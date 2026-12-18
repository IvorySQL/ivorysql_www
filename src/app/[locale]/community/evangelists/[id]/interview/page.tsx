import Image from "next/image";
import { notFound } from "next/navigation";

import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  Crown,
  ExternalLink,
  Github,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { EVANGELISTS_2026, getEnrichedEvangelists } from "@/lib/evangelists";
import { buildAlternates } from "@/lib/hreflang";

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (/[\u4e00-\u9fa5]/.test(trimmed)) {
    return trimmed.slice(-2);
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
}

export function generateStaticParams() {
  const withInterviews = EVANGELISTS_2026.filter((ev) => Boolean(ev.interview));
  return routing.locales.flatMap((locale) =>
    withInterviews.map((ev) => ({ locale, id: ev.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const { evangelists } = getEnrichedEvangelists(locale);
  const evangelist = evangelists.find((e) => e.id === id);

  if (!evangelist || !evangelist.interview) {
    return { title: "Interview Not Found" };
  }

  const t = await getTranslations({ locale, namespace: "EvangelistsPage" });
  const title = `${t("interviewMetaTitle", { name: evangelist.name })} | ${t("metaTitle")}`;
  const description = evangelist.interview.bio;

  return {
    title,
    description,
    alternates: buildAlternates(
      `/community/evangelists/${evangelist.id}/interview`,
    ),
    openGraph: {
      title,
      description,
      type: "article",
    },
  };
}

export default async function EvangelistInterviewPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const { evangelists } = getEnrichedEvangelists(locale);
  const evangelist = evangelists.find((e) => e.id === id);

  if (!evangelist || !evangelist.interview) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "EvangelistsPage" });
  const { interview } = evangelist;
  const otherSeniorInterviews = evangelists.filter(
    (e) => e.id !== evangelist.id && Boolean(e.interview),
  );
  const isDraft = !interview.publishedAt;

  return (
    <div className="bg-background min-h-[75vh]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.09),transparent_28%),radial-gradient(circle_at_left_20%,rgba(37,99,235,0.05),transparent_24%),linear-gradient(180deg,#fdfbf6_0%,#ffffff_30%,#f8fafc_100%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(245,199,107,0.11),transparent_30%),radial-gradient(circle_at_left_20%,rgba(59,130,246,0.08),transparent_24%),linear-gradient(180deg,#090f1d_0%,#0c1324_35%,#090f1d_100%)]" />

      <article className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="mx-auto max-w-4xl">
          {/* Top Navigation Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/community/evangelists"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            >
              <ChevronLeft className="size-4" />
              {t("backToEvangelists")}
            </Link>

            <Link
              href={`/community/evangelists/${evangelist.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50/80 px-3.5 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
            >
              <Award className="size-3.5" />
              {t("interviewViewCard")}
            </Link>
          </div>

          {/* Guest Profile & Bio Header (人物简介) */}
          <header className="relative overflow-hidden rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50/80 via-white to-white p-6 shadow-sm md:p-8 dark:border-amber-500/35 dark:from-amber-950/25 dark:via-slate-900/95 dark:to-slate-900">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              {/* Avatar */}
              <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-2xl font-bold text-white shadow-md ring-2 ring-amber-400/70 sm:size-24">
                {evangelist.avatarSrc ? (
                  <Image
                    src={evangelist.avatarSrc}
                    alt={evangelist.name}
                    width={96}
                    height={96}
                    unoptimized
                    className="size-full object-cover"
                  />
                ) : (
                  <span>{getInitials(evangelist.name)}</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                    <Crown className="size-3.5" />
                    {t("interviewBadge")}
                  </span>
                  {interview.publishedAt ? (
                    <span className="text-muted-foreground text-xs font-medium">
                      {t("interviewPublishedOn", { date: interview.publishedAt })}
                    </span>
                  ) : null}
                </div>

                <h1 className="text-foreground mt-3 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                  {evangelist.name}
                </h1>

                {evangelist.title ? (
                  <p className="text-muted-foreground mt-1 text-sm font-medium sm:text-base">
                    {evangelist.title}
                  </p>
                ) : null}

                {/* Guest Bio Block */}
                <div className="mt-4 rounded-2xl border border-amber-200/60 bg-white/85 p-4 dark:border-amber-500/20 dark:bg-slate-950/50">
                  <p className="text-xs font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                    {t("interviewBioHeading")}
                  </p>
                  <p className="text-foreground/90 mt-1.5 text-sm leading-relaxed sm:text-[15px]">
                    {interview.bio}
                  </p>
                </div>

                {/* Stats & Quick Links */}
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-800 dark:text-amber-300">
                    <Sparkles className="size-3.5" />
                    {evangelist.points} {t("pointsUnit")}
                  </span>
                  {evangelist.blogs.length > 0 ? (
                    <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">
                      <BookOpen className="size-3.5" />
                      {t("countBlogs", { count: evangelist.blogs.length })}
                    </span>
                  ) : null}
                  {evangelist.events.length > 0 ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Calendar className="size-3.5" />
                      {t("countEvents", { count: evangelist.events.length })}
                    </span>
                  ) : null}
                  {evangelist.contributorSlug ? (
                    <Link
                      href={`/community/contributors/${evangelist.contributorSlug}`}
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                    >
                      <Award className="size-3.5" />
                      {t("viewContributorCard")}
                    </Link>
                  ) : null}
                  {evangelist.github ? (
                    <a
                      href={`https://github.com/${evangelist.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                    >
                      <Github className="size-3.5" />@{evangelist.github}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </header>

          {/* Highlight Quote (when published) */}
          {interview.quote ? (
            <blockquote className="mt-8 rounded-2xl border-l-4 border-amber-500 bg-amber-50/70 px-6 py-5 dark:bg-amber-500/10">
              <div className="flex items-start gap-3">
                <MessageSquareQuote className="mt-0.5 size-6 shrink-0 text-amber-600 dark:text-amber-400" />
                <p className="text-foreground text-base font-medium italic leading-relaxed md:text-lg">
                  “{interview.quote}”
                </p>
              </div>
            </blockquote>
          ) : null}

          {/* Editorial Intro */}
          {interview.intro ? (
            <p className="text-muted-foreground mt-8 text-base leading-relaxed md:text-[17px]">
              {interview.intro}
            </p>
          ) : null}

          {/* Q&A Section */}
          <section className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-foreground flex items-center gap-2 text-xl font-bold tracking-tight md:text-2xl">
                <MessageSquareQuote className="size-5 text-amber-600 dark:text-amber-400" />
                {t("interviewQaHeading")}
              </h2>
            </div>

            {isDraft ? (
              <div className="mb-6 rounded-2xl border border-amber-300/70 bg-amber-50/70 px-5 py-4 dark:border-amber-500/30 dark:bg-amber-500/10">
                <p className="text-sm font-semibold text-amber-900 dark:text-amber-300">
                  {t("interviewDraftBannerTitle")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-amber-800/90 dark:text-amber-200/80">
                  {t("interviewDraftBannerDesc")}
                </p>
              </div>
            ) : null}

            <div className="space-y-5">
              {interview.qa.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/80 bg-white/90 p-5 shadow-2xs md:p-6 dark:border-slate-800 dark:bg-slate-900/75"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 font-mono text-xs font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                      Q{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-foreground text-base font-semibold leading-snug md:text-lg">
                        {item.question}
                      </h3>

                      {item.answer ? (
                        <div className="text-foreground/85 mt-4 space-y-3 border-t border-zinc-100 pt-4 text-[15px] leading-relaxed dark:border-slate-800">
                          {item.answer
                            .split(/\n{2,}/)
                            .filter(Boolean)
                            .map((para, pIdx) => (
                              <p key={pIdx} className="whitespace-pre-line">
                                {para}
                              </p>
                            ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground mt-3 border-t border-dashed border-zinc-200 pt-3 text-sm italic dark:border-slate-800">
                          {t("interviewAnswerPending")}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Contributions */}
          {evangelist.blogs.length > 0 || evangelist.events.length > 0 ? (
            <section className="mt-12 border-t border-zinc-200/80 pt-8 dark:border-slate-800">
              <h2 className="text-foreground text-lg font-bold">
                {t("contributionsHeading")}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {evangelist.blogs.slice(0, 4).map((blog) => (
                  <Link
                    key={blog.slug}
                    href={blog.path}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white/85 px-4 py-3.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                        {t("kindBlog")}
                      </span>
                      <p className="text-foreground mt-1.5 line-clamp-1 text-sm font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {blog.title}
                      </p>
                    </div>
                    <ExternalLink className="text-muted-foreground size-4 shrink-0 opacity-50 group-hover:opacity-100" />
                  </Link>
                ))}
                {evangelist.events.slice(0, 4).map((event) => (
                  <Link
                    key={event.slug}
                    href={event.path}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white/85 px-4 py-3.5 transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {t("kindEvent")}
                      </span>
                      <p className="text-foreground mt-1.5 line-clamp-1 text-sm font-medium group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        {event.title}
                      </p>
                    </div>
                    <ExternalLink className="text-muted-foreground size-4 shrink-0 opacity-50 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {/* Other Senior Evangelist Interviews */}
          {otherSeniorInterviews.length > 0 ? (
            <section className="mt-12 border-t border-zinc-200/80 pt-8 dark:border-slate-800">
              <h2 className="text-foreground text-lg font-bold">
                {t("interviewOtherSenior")}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {otherSeniorInterviews.map((other) => (
                  <Link
                    key={other.id}
                    href={`/community/evangelists/${other.id}/interview`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-amber-200/70 bg-white/90 p-4 transition-all hover:border-amber-400 hover:shadow-sm dark:border-amber-500/25 dark:bg-slate-900/75"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-sm font-bold text-white">
                        {other.avatarSrc ? (
                          <Image
                            src={other.avatarSrc}
                            alt={other.name}
                            width={44}
                            height={44}
                            unoptimized
                            className="size-full object-cover"
                          />
                        ) : (
                          <span>{getInitials(other.name)}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-foreground truncate font-semibold group-hover:text-amber-700 dark:group-hover:text-amber-300">
                          {other.name}
                        </p>
                        {other.title ? (
                          <p className="text-muted-foreground truncate text-xs">
                            {other.title}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-amber-600 transition-transform group-hover:translate-x-0.5 dark:text-amber-400" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}
