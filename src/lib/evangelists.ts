import { contributors } from "./contributors";
import { getSortedEvents, type IvoryEvent } from "./events";
import { getSortedPosts, type BlogPost } from "./posts";

export type EvangelistTier = "senior" | "community";

export type ExternalContributionType = "video" | "article" | "event" | "community";

export interface ExternalContribution {
  type: ExternalContributionType;
  titleZh: string;
  titleEn: string;
  url?: string;
  date?: string;
  platform?: string;
}

export interface EvangelistDefinition {
  id: string;
  nameZh: string;
  nameEn: string;
  titleZh?: string;
  titleEn?: string;
  tier: EvangelistTier;
  points: number;
  qualifiedDate: string | null;
  github?: string;
  avatarSrc?: string;
  /** Exact author names in content/blog/ frontmatter */
  authorAliases: string[];
  /** Verified event slugs in content/events/ matching dashboard records */
  eventSlugs: string[];
  externalContributions: ExternalContribution[];
}

export interface LinkedBlogItem {
  slug: string;
  title: string;
  date: string;
  path: string;
}

export interface LinkedEventItem {
  slug: string;
  title: string;
  date: string;
  type: "Online" | "Offline";
  path: string;
}

export interface EnrichedEvangelist {
  id: string;
  name: string;
  nameZh: string;
  nameEn: string;
  title: string | null;
  tier: EvangelistTier;
  points: number;
  qualifiedDate: string | null;
  github: string | null;
  avatarSrc: string | null;
  contributorSlug: string | null;
  blogs: LinkedBlogItem[];
  events: LinkedEventItem[];
  externalContributions: {
    type: ExternalContributionType;
    title: string;
    url?: string;
    date?: string;
    platform?: string;
  }[];
  totalVisibleContributions: number;
}

export const EVANGELIST_PROGRAM_STATS = {
  year: 2026,
  seniorThreshold: 300,
  communityThreshold: 100,
  programNewsPath: "/news/ivorysql-evangelist-program-2026",
  applyUrl: "https://fucunptg.jsjform.com/f/ihp4Xj",
};

/**
 * Qualified 2026 IvorySQL Evangelists (points >= 100), ordered by points.
 * - Blog posts in content/blog/ are matched automatically via frontmatter `author`.
 * - Community events in content/events/ are linked explicitly via verified `eventSlugs`
 *   so cross-promotion links inside other event pages never cause false matches.
 */
export const EVANGELISTS_2026: EvangelistDefinition[] = [
  {
    id: "shang-lei",
    nameZh: "尚雷",
    nameEn: "Shang Lei",
    titleZh: "IvorySQL 社区高级布道者 · 直播活动策划人",
    titleEn: "IvorySQL Senior Evangelist · Live Event Organizer",
    tier: "senior",
    points: 641,
    qualifiedDate: "2026-06-17",
    github: "shlei6067",
    avatarSrc: "/images/contributors/avatars/shlei6067.png",
    authorAliases: ["尚雷", "Shang Lei", "shlei6067"],
    eventSlugs: [
      "event-202614",
      "event-202613",
      "event-202612",
      "event-202611",
      "event-202610",
      "event-202609",
      "event-202608",
      "event-202606",
    ],
    externalContributions: [],
  },
  {
    id: "ma-shunhua",
    nameZh: "马顺华",
    nameEn: "ShunWah",
    titleZh: "IvorySQL 社区高级布道者",
    titleEn: "IvorySQL Senior Evangelist",
    tier: "senior",
    points: 308,
    qualifiedDate: "2026-07-15",
    authorAliases: ["马顺华", "ShunWah"],
    eventSlugs: ["event-202623", "event-202617", "event-202615"],
    externalContributions: [],
  },
  {
    id: "digoal",
    nameZh: "德哥",
    nameEn: "Digoal",
    titleZh: "PostgreSQL ACED · IvorySQL 高级布道者",
    titleEn: "PostgreSQL ACED · IvorySQL Senior Evangelist",
    tier: "senior",
    points: 301,
    qualifiedDate: "2026-07-29",
    github: "digoal",
    avatarSrc: "/images/contributors/avatars/digoal.png",
    authorAliases: ["德哥", "digoal"],
    eventSlugs: [
      "event-202619",
      "event-202615",
      "event-202612",
      "event-202606",
      "event-202604",
    ],
    externalContributions: [
      {
        type: "community",
        titleZh: "向 IvorySQL 主仓库提交代码 / 文档 PR #1490",
        titleEn: "Contributed PR #1490 to IvorySQL core repository",
        url: "https://github.com/IvorySQL/IvorySQL/pull/1490",
        date: "2026-08-01",
        platform: "GitHub",
      },
    ],
  },
  {
    id: "yin-haiwen",
    nameZh: "尹海文",
    nameEn: "Yin Haiwen",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 271,
    qualifiedDate: "2026-09-02",
    github: "Haiwen-Yin",
    authorAliases: ["尹海文", "Yin Haiwen", "Haiwen-Yin"],
    eventSlugs: ["event-202623", "event-202614", "event-202610", "event-202604"],
    externalContributions: [
      {
        type: "article",
        titleZh: "授权官方渠道发布 PostgreSQL 技术实践文章",
        titleEn: "Published PostgreSQL technical article via official channels",
        date: "2026-10-22",
        platform: "WeChat",
      },
    ],
  },
  {
    id: "fu-chao",
    nameZh: "付超",
    nameEn: "Fu Chao",
    titleZh: "Oracle ACE & PostgreSQL ACE",
    titleEn: "Oracle ACE & PostgreSQL ACE",
    tier: "community",
    points: 245,
    qualifiedDate: "2026-07-29",
    github: "liketoochao",
    avatarSrc: "/images/contributors/avatars/liketoochao.png",
    authorAliases: ["付超", "Fu Chao", "liketoochao"],
    eventSlugs: [
      "event-202615",
      "event-202614",
      "event-202612",
      "event-202609",
      "event-202604",
    ],
    externalContributions: [],
  },
  {
    id: "yang-xiangbo",
    nameZh: "杨向博",
    nameEn: "Nickyoung (Yang Xiangbo)",
    titleZh: "PostgreSQL ACE",
    titleEn: "PostgreSQL ACE",
    tier: "community",
    points: 245,
    qualifiedDate: "2026-07-29",
    authorAliases: ["杨向博", "Nickyoung", "Yang Xiangbo"],
    eventSlugs: [
      "event-202615",
      "event-202614",
      "event-202613",
      "event-202612",
      "event-202609",
      "event-202604",
    ],
    externalContributions: [],
  },
  {
    id: "wei-bo",
    nameZh: "魏波",
    nameEn: "Wei Bo",
    titleZh: "社区副秘书长 · IvorySQL 社区布道者",
    titleEn: "Deputy Secretary-General · IvorySQL Evangelist",
    tier: "community",
    points: 233,
    qualifiedDate: null,
    authorAliases: ["魏波", "Wei Bo"],
    eventSlugs: ["event-202618", "event-202604"],
    externalContributions: [],
  },
  {
    id: "yan-shaoan",
    nameZh: "严少安",
    nameEn: "Shawn Yan",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 193,
    qualifiedDate: "2026-08-14",
    github: "shawn0915",
    avatarSrc: "/images/contributors/avatars/shawn0915.png",
    authorAliases: ["严少安", "Shawn Yan", "shawn0915"],
    eventSlugs: ["event-202604"],
    externalContributions: [
      {
        type: "article",
        titleZh: "墨天轮专栏发布 IvorySQL 深度技术文章",
        titleEn: "Published IvorySQL deep-dive technical article on Modb",
        url: "https://www.modb.pro/db/2108103571438919680",
        date: "2026-10-08",
        platform: "Modb",
      },
    ],
  },
  {
    id: "yang-yu",
    nameZh: "杨宇",
    nameEn: "Yang Yu",
    titleZh: "PG ACE · IvorySQL 视频课程讲师",
    titleEn: "PG ACE · IvorySQL Video Course Instructor",
    tier: "community",
    points: 160,
    qualifiedDate: "2026-06-15",
    authorAliases: ["杨宇", "Yang Yu"],
    eventSlugs: ["event-202604"],
    externalContributions: [
      {
        type: "video",
        titleZh: "录制完整 IvorySQL 系列视频课程（B 站合集）",
        titleEn: "Recorded full IvorySQL video course series on Bilibili",
        url: "https://space.bilibili.com/318176113/lists/8347881?type=season",
        date: "2026-06-15",
        platform: "Bilibili",
      },
    ],
  },
  {
    id: "zhang-chen",
    nameZh: "张晨",
    nameEn: "Zhang Chen",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 150,
    qualifiedDate: "2026-07-25",
    github: "wublabdubdub",
    authorAliases: ["张晨", "ZhangChen", "Zhang Chen", "wublabdubdub"],
    eventSlugs: ["event-202611", "event-202604"],
    externalContributions: [],
  },
  {
    id: "liu-huayang",
    nameZh: "刘华阳",
    nameEn: "Liu Huayang",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 141,
    qualifiedDate: "2026-09-15",
    authorAliases: ["刘华阳", "Liu Huayang"],
    eventSlugs: ["event-202609", "event-202604"],
    externalContributions: [
      {
        type: "article",
        titleZh: "破壁与共生：IvorySQL 的发展之路及其对开源 PostgreSQL 生态的贡献",
        titleEn: "IvorySQL's Journey and Contribution to the Open-Source PostgreSQL Ecosystem",
        url: "https://mp.weixin.qq.com/s/jCi-uvIbnDI9kXhXcsJwLw",
        date: "2026-11-25",
        platform: "WeChat",
      },
      {
        type: "article",
        titleZh: "授权官方渠道发布 IvorySQL 技术文章",
        titleEn: "Published IvorySQL technical article via official channels",
        url: "https://mp.weixin.qq.com/s/3OeyjDDVDkATDLBsk5D-5w",
        date: "2026-09-15",
        platform: "WeChat",
      },
    ],
  },
  {
    id: "shan-jia",
    nameZh: "山佳",
    nameEn: "Shan Jia",
    titleZh: "数据库从业者 · IvorySQL 社区布道者",
    titleEn: "Database Practitioner · IvorySQL Evangelist",
    tier: "community",
    points: 141,
    qualifiedDate: "2026-11-09",
    authorAliases: ["山佳", "Shan Jia"],
    eventSlugs: [],
    externalContributions: [],
  },
  {
    id: "ge-yunjie",
    nameZh: "葛云杰",
    nameEn: "Jack Ge (Ge Yunjie)",
    titleZh: "IvorySQL 生态集成与社区布道者",
    titleEn: "IvorySQL Ecosystem & Community Evangelist",
    tier: "community",
    points: 140,
    qualifiedDate: "2026-08-07",
    github: "fiyo",
    authorAliases: ["葛云杰", "Jack Ge", "fiyo"],
    eventSlugs: [],
    externalContributions: [
      {
        type: "community",
        titleZh: "推动产品与工具生态深度集成 IvorySQL",
        titleEn: "Integrated IvorySQL support into ecosystem tooling",
        date: "2026-07-27",
        platform: "Ecosystem",
      },
      {
        type: "article",
        titleZh: "授权官方渠道发布 IvorySQL 技术实践文章",
        titleEn: "Published IvorySQL technical practice article",
        url: "https://mp.weixin.qq.com/s/MMjLHGBI4DQXrEVP4UrEZw",
        date: "2026-08-07",
        platform: "WeChat",
      },
    ],
  },
  {
    id: "liu-zhilong",
    nameZh: "刘智龙",
    nameEn: "Liu Zhilong",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 130,
    qualifiedDate: "2026-12-12",
    authorAliases: ["刘智龙", "Liu Zhilong"],
    eventSlugs: ["event-202623", "event-202610", "event-202604"],
    externalContributions: [],
  },
  {
    id: "shi-jiawei",
    nameZh: "施嘉伟",
    nameEn: "Shi Jiawei",
    titleZh: "Oracle ACE Pro & PostgreSQL ACE",
    titleEn: "Oracle ACE Pro & PostgreSQL ACE",
    tier: "community",
    points: 130,
    qualifiedDate: "2026-09-21",
    github: "sjw1933",
    avatarSrc: "/images/contributors/avatars/sjw1933.png",
    authorAliases: ["施嘉伟", "Shi Jiawei", "sjw1933"],
    eventSlugs: [],
    externalContributions: [],
  },
  {
    id: "lai-zhiming",
    nameZh: "赖志明",
    nameEn: "Lai Zhiming",
    titleZh: "IvorySQL 社区布道者 · 活动联播伙伴",
    titleEn: "IvorySQL Community Evangelist · Broadcast Partner",
    tier: "community",
    points: 128,
    qualifiedDate: "2026-09-16",
    authorAliases: ["赖志明", "Lai Zhiming"],
    eventSlugs: [
      "event-202616",
      "event-202614",
      "event-202612",
      "event-202608",
    ],
    externalContributions: [
      {
        type: "community",
        titleZh: "持续在社区渠道同步转播并推广 IvorySQL 发版及活动动态",
        titleEn: "Co-broadcasted sessions and promoted IvorySQL releases & events",
        date: "2026-06 ~ 2026-12",
        platform: "Live Broadcast",
      },
    ],
  },
  {
    id: "wu-liang",
    nameZh: "吴亮",
    nameEn: "Wu Liang",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 148,
    qualifiedDate: "2026-11-27",
    authorAliases: ["吴亮", "Wu Liang"],
    eventSlugs: [],
    externalContributions: [
      {
        type: "article",
        titleZh: "IvorySQL 是怎么把 Oracle 兼容塞进 PostgreSQL 内核的",
        titleEn: "How IvorySQL Builds Oracle Compatibility into the PostgreSQL Kernel",
        url: "https://www.modb.pro/db/2121135548111884288",
        date: "2026-11-15",
        platform: "Modb",
      },
      {
        type: "video",
        titleZh: "IvorySQL 技术实践视频（B 站）",
        titleEn: "IvorySQL Hands-On Technical Video on Bilibili",
        url: "https://www.bilibili.com/video/BV1pqTD6vEkj/",
        date: "2026-07-06",
        platform: "Bilibili",
      },
    ],
  },
  {
    id: "xu-fugui",
    nameZh: "徐福贵",
    nameEn: "Xu Fugui",
    titleZh: "PostgreSQL PCM · MySQL2PG 作者",
    titleEn: "PostgreSQL PCM · Author of MySQL2PG",
    tier: "community",
    points: 117,
    qualifiedDate: "2026-10-26",
    authorAliases: ["徐福贵", "Xu Fugui"],
    eventSlugs: [],
    externalContributions: [
      {
        type: "article",
        titleZh: "授权官方渠道发布多篇 IvorySQL / PostgreSQL 迁移与实践文章",
        titleEn: "Published multiple IvorySQL & PostgreSQL migration articles",
        url: "https://mp.weixin.qq.com/s/BOdFbf4nuUJrGCqYRLDsCQ",
        date: "2026-09 ~ 2026-10",
        platform: "WeChat",
      },
    ],
  },
  {
    id: "qiqitianqing",
    nameZh: "柒柒天晴",
    nameEn: "Qiqitianqing (qqtq)",
    titleZh: "数据库从业者 · IvorySQL 社区布道者",
    titleEn: "Database Practitioner · IvorySQL Evangelist",
    tier: "community",
    points: 112,
    qualifiedDate: "2026-10-29",
    github: "qqtq-dev",
    avatarSrc: "/images/contributors/avatars/qqtq-dev.png",
    authorAliases: ["柒柒天晴", "qqtq", "qiqitianqing", "qqtq-dev", "July-Camellia"],
    eventSlugs: [],
    externalContributions: [
      {
        type: "community",
        titleZh: "向 IvorySQL 提交社区改进建议 Issue #2151",
        titleEn: "Submitted community enhancement proposal Issue #2151",
        url: "https://github.com/IvorySQL/IvorySQL/issues/2151",
        date: "2026-09-21",
        platform: "GitHub",
      },
    ],
  },
  {
    id: "cui-peng",
    nameZh: "崔鹏",
    nameEn: "Cui Peng",
    titleZh: "IvorySQL 社区布道者 · 活动讲师",
    titleEn: "IvorySQL Community Evangelist · Speaker",
    tier: "community",
    points: 110,
    qualifiedDate: "2026-08-12",
    authorAliases: ["崔鹏", "Cui Peng"],
    eventSlugs: ["event-202613", "event-202609", "event-202604"],
    externalContributions: [],
  },
  {
    id: "li-cheng",
    nameZh: "李枨",
    nameEn: "Li Cheng",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 105,
    qualifiedDate: "2026-11-26",
    github: "muzimu217",
    avatarSrc: "/images/contributors/avatars/muzimu217.png",
    authorAliases: ["李枨", "Li Cheng", "muzimu217"],
    eventSlugs: [],
    externalContributions: [
      {
        type: "article",
        titleZh: "IvorySQL 与 OpenTenBase 怎么选：分布式与 Oracle 兼容两条路",
        titleEn: "IvorySQL vs. OpenTenBase: Comparing Distributed & Oracle-Compatible Paths",
        url: "https://cloud.tencent.com/developer/article/2775503",
        date: "2026-11-09",
        platform: "Tencent Cloud",
      },
      {
        type: "article",
        titleZh: "Oracle 兼容分层详解：IvorySQL 与 OpenTenBase 各做到哪一层",
        titleEn: "Deep Dive into Oracle Compatibility Layers: IvorySQL vs. OpenTenBase",
        url: "https://blog.csdn.net/2401_87707683/article/details/170037666",
        date: "2026-11-09",
        platform: "CSDN",
      },
    ],
  },
];

function matchBlogsForEvangelist(
  posts: BlogPost[],
  aliases: string[],
): LinkedBlogItem[] {
  const lowerAliases = aliases.map((a) => a.toLowerCase());
  return posts
    .filter((post) => {
      const author = (post.author || "").toLowerCase().trim();
      return lowerAliases.some(
        (alias) => author === alias || author.includes(alias),
      );
    })
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      path: post.path,
    }));
}

function matchEventsBySlugs(
  eventMap: Map<string, IvoryEvent>,
  slugs: string[],
): LinkedEventItem[] {
  const items: LinkedEventItem[] = [];
  for (const slug of slugs) {
    const event = eventMap.get(slug);
    if (!event) continue;
    items.push({
      slug: event.slug,
      title: event.title,
      date: event.date,
      type: event.type,
      path: event.path,
    });
  }
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

function findContributorSlug(def: EvangelistDefinition): string | null {
  const gh = def.github?.toLowerCase();
  const aliasSet = new Set(
    [def.nameZh, def.nameEn, ...def.authorAliases].map((v) =>
      v.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, ""),
    ),
  );

  const match = contributors.find((c) => {
    if (gh && c.github && c.github.toLowerCase() === gh) return true;
    const normName = c.name
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
    return aliasSet.has(normName) || aliasSet.has(c.id.toLowerCase());
  });

  return match ? match.slug : null;
}

export function getEnrichedEvangelists(locale: string): {
  evangelists: EnrichedEvangelist[];
  summary: {
    total: number;
    seniorCount: number;
    communityCount: number;
    linkedBlogsCount: number;
    linkedEventsCount: number;
  };
} {
  const isZh = locale === "zh";
  const posts = getSortedPosts(locale);
  const events = getSortedEvents(locale);
  const eventMap = new Map(events.map((e) => [e.slug, e]));

  const uniqueBlogSlugs = new Set<string>();
  const uniqueEventSlugs = new Set<string>();

  const evangelists: EnrichedEvangelist[] = EVANGELISTS_2026.map((def) => {
    const blogs = matchBlogsForEvangelist(posts, def.authorAliases);
    const linkedEvents = matchEventsBySlugs(eventMap, def.eventSlugs);

    blogs.forEach((b) => uniqueBlogSlugs.add(b.slug));
    linkedEvents.forEach((e) => uniqueEventSlugs.add(e.slug));

    const externalContributions = def.externalContributions.map((item) => ({
      type: item.type,
      title: isZh ? item.titleZh : item.titleEn,
      url: item.url,
      date: item.date,
      platform: item.platform,
    }));

    const avatarSrc =
      def.avatarSrc ||
      (def.github ? `https://github.com/${def.github}.png?size=240` : null);

    return {
      id: def.id,
      name: isZh ? def.nameZh : def.nameEn,
      nameZh: def.nameZh,
      nameEn: def.nameEn,
      title: isZh ? def.titleZh || null : def.titleEn || null,
      tier: def.tier,
      points: def.points,
      qualifiedDate: def.qualifiedDate,
      github: def.github || null,
      avatarSrc,
      contributorSlug: findContributorSlug(def),
      blogs,
      events: linkedEvents,
      externalContributions,
      totalVisibleContributions:
        blogs.length + linkedEvents.length + externalContributions.length,
    };
  });

  return {
    evangelists,
    summary: {
      total: evangelists.length,
      seniorCount: evangelists.filter((e) => e.tier === "senior").length,
      communityCount: evangelists.filter((e) => e.tier === "community").length,
      linkedBlogsCount: uniqueBlogSlugs.size,
      linkedEventsCount: uniqueEventSlugs.size,
    },
  };
}
