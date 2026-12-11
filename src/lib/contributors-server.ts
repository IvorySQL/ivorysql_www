import {
  contributors,
  getContributorBySlug,
  type Contributor,
  type ContributorHighlight,
} from "./contributors";
import { getEnrichedEvangelists, type EnrichedEvangelist } from "./evangelists";
import { getSortedPosts, type BlogPost } from "./posts";

function normKey(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
}

function matchEvangelistForContributor(
  contributor: Contributor,
  evangelists: EnrichedEvangelist[],
): EnrichedEvangelist | null {
  const slugLower = contributor.slug.toLowerCase();
  const ghLower = contributor.github?.toLowerCase() || null;
  const normName = normKey(contributor.name);
  const normId = normKey(contributor.id);
  const aliases = new Set(
    (contributor.searchAliases || []).map((a) => normKey(a)),
  );

  return (
    evangelists.find((ev) => {
      if (ev.contributorSlug && ev.contributorSlug.toLowerCase() === slugLower) {
        return true;
      }
      if (ghLower && ev.github && ev.github.toLowerCase() === ghLower) {
        return true;
      }
      const evKeys = [normKey(ev.nameZh), normKey(ev.nameEn), normKey(ev.id)];
      return evKeys.some(
        (k) => k === normName || k === normId || aliases.has(k),
      );
    }) || null
  );
}

function matchDirectBlogPosts(
  contributor: Contributor,
  posts: BlogPost[],
): ContributorHighlight[] {
  const keys = new Set(
    [
      contributor.name,
      contributor.github || "",
      ...(contributor.searchAliases || []),
    ]
      .map((v) => v.trim().toLowerCase())
      .filter((v) => v.length >= 3),
  );

  return posts
    .filter((post) => {
      const author = (post.author || "").trim().toLowerCase();
      return author && keys.has(author);
    })
    .map((post) => ({
      type: "blog" as const,
      ref: "BLOG",
      title: post.title,
      url: post.path,
      date: post.date,
    }));
}

function enrichSingleContributor(
  contributor: Contributor,
  evangelists: EnrichedEvangelist[],
  posts: BlogPost[],
): Contributor {
  const matchedEv = matchEvangelistForContributor(contributor, evangelists);
  const extraItems: ContributorHighlight[] = [];

  if (matchedEv) {
    for (const blog of matchedEv.blogs) {
      extraItems.push({
        type: "blog",
        ref: "BLOG",
        title: blog.title,
        url: blog.path,
        date: blog.date,
      });
    }
    for (const event of matchedEv.events) {
      extraItems.push({
        type: "event",
        ref: "EVENT",
        title: event.title,
        url: event.path,
        date: event.date,
      });
    }
    for (const ext of matchedEv.externalContributions) {
      if (!ext.url) continue;
      extraItems.push({
        type: ext.type === "event" ? "event" : "blog",
        ref: ext.type === "video" ? "VIDEO" : ext.type === "event" ? "EVENT" : "BLOG",
        title: ext.title,
        url: ext.url,
        date: ext.date || "",
      });
    }
  } else {
    extraItems.push(...matchDirectBlogPosts(contributor, posts));
  }

  if (extraItems.length === 0) {
    return contributor;
  }

  // Deduplicate against existing highlights by normalized URL path or title
  const seenUrls = new Set(
    contributor.highlights.map((h) =>
      h.url.replace(/^https?:\/\/(www\.)?ivorysql\.org\/(zh|en)/, ""),
    ),
  );
  const seenTitles = new Set(
    contributor.highlights.map((h) => h.title.trim().toLowerCase()),
  );

  const uniqueExtras: ContributorHighlight[] = [];
  for (const item of extraItems) {
    const normalizedUrl = item.url.replace(
      /^https?:\/\/(www\.)?ivorysql\.org\/(zh|en)/,
      "",
    );
    const normalizedTitle = item.title.trim().toLowerCase();
    if (seenUrls.has(normalizedUrl) || seenTitles.has(normalizedTitle)) {
      continue;
    }
    seenUrls.add(normalizedUrl);
    seenTitles.add(normalizedTitle);
    uniqueExtras.push(item);
  }

  if (uniqueExtras.length === 0) {
    return contributor;
  }

  const mergedHighlights = [...contributor.highlights, ...uniqueExtras].sort(
    (a, b) => (b.date || "").localeCompare(a.date || ""),
  );

  // Merge search aliases so Chinese names from Evangelist profiles are also searchable
  const mergedAliases = new Set(contributor.searchAliases || []);
  if (matchedEv) {
    mergedAliases.add(matchedEv.nameZh);
    mergedAliases.add(matchedEv.nameEn);
  }

  return {
    ...contributor,
    searchAliases:
      mergedAliases.size > 0 ? Array.from(mergedAliases) : contributor.searchAliases,
    stats: {
      ...contributor.stats,
      total: contributor.stats.total + uniqueExtras.length,
    },
    highlights: mergedHighlights,
  };
}

export function getEnrichedContributors(locale: string): Contributor[] {
  const { evangelists } = getEnrichedEvangelists(locale);
  const posts = getSortedPosts(locale);
  return contributors.map((c) => enrichSingleContributor(c, evangelists, posts));
}

export function getEnrichedContributorBySlug(
  locale: string,
  slug: string,
): Contributor | undefined {
  const contributor = getContributorBySlug(slug);
  if (!contributor) return undefined;
  const { evangelists } = getEnrichedEvangelists(locale);
  const posts = getSortedPosts(locale);
  return enrichSingleContributor(contributor, evangelists, posts);
}
