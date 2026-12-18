import activitySnapshot from "./contributors-activity.snapshot.json";

const CONTRIBUTORS_BY_YEAR: Record<number, string[]> = {
  2026: [
    "123123213weqw",
    "3219378872",
    "3296442201",
    "89799969",
    "Adria0615",
    "ai-yang",
    "Aias00",
    "anapplebeee",
    "btlqql",
    "cedric-villemain",
    "coo-moon",
    "Cui-Peng",
    "db-nikhil",
    "digoal",
    "elephone-184",
    "elodiefb",
    "enkilee",
    "fiyo",
    "gaoxueyu",
    "ghost",
    "goeason-world",
    "grant-zhou",
    "hanjianqiao",
    "happym51888",
    "jerome-peng",
    "jiangdaoli11",
    "jiaoshuntian",
    "July-Camellia",
    "Lai-Zhiming",
    "leiyanliang",
    "liangxiangyu",
    "liketoochao",
    "lispking",
    "Liu-Huayang",
    "Liu-Zhilong",
    "liujinyang-highgo",
    "liuxiaohui",
    "liyuan",
    "messere1",
    "movead123",
    "muzimu217",
    "Muzzammil242",
    "oreo-yang",
    "panzhenhao",
    "pierre-forstmann",
    "pilichoumao",
    "qiqitianqing",
    "R0CKing666",
    "Renli-Zou",
    "rophy",
    "Shan-Jia",
    "Shawn-Yan",
    "shizhuoyan",
    "shlei6067",
    "ShunWah",
    "Sixian-Gao",
    "sjw1933",
    "sportswang",
    "sriray",
    "steven-niu",
    "suige",
    "Tang-Cheng",
    "taozheng",
    "tian1220A",
    "tju-yxq",
    "unbridled-41",
    "voong",
    "Wang1rrr",
    "Wei-Bo",
    "Wu-Liang",
    "wublabdubdub",
    "xiaoyu509",
    "xinjie-lyu",
    "xuhuicai",
    "Xu-Fugui",
    "Yang-Xiangbo",
    "Yang-Yu",
    "yasir-hussain-shah",
    "yes7rose",
    "Yin-Haiwen",
    "youngkermit8-coder",
    "Yuky-499",
    "yuluo-yx",
    "yyqdbngt",
    "z20081120087",
    "Z95-cmyk",
    "zhangzhe",
    "zhaofawei",
    "zhaohai666",
    "Zhibin-Wang",
    "zjncs",
    "zmuxuny",
  ],
  2025: [
    "Alex-Guo",
    "Amberwww1",
    "Bei-Fu",
    "Carlos-Chong",
    "Cary-Huang",
    "Cedric-Villemain",
    "Dapeng-Wang",
    "Denis-Lussier",
    "Fawei-Zhao",
    "Gavin-LYU",
    "Ge-Sui",
    "Grant-Zhou",
    "Hulin-Ji",
    "Imran-Zaheer",
    "JiaoShuntian",
    "Kang-Wang",
    "Lily-Wang",
    "Martin-Gerhardy",
    "Mingran-Feng",
    "Oreo-Yang",
    "Pedro-Lopez",
    "RRRRhl",
    "Renli-Zou",
    "Rophy-Tsai",
    "Ruike-Sun",
    "Ruohang-Feng",
    "Shaolin-Chu",
    "Shawn-Yan",
    "Shoubo-Wang",
    "Shuisen-Tong",
    "Steven-Niu",
    "Xiangyu-Liang",
    "Xiaohui-Liu",
    "Xueyu-Gao",
    "Yanliang-Lei",
    "Yasir-Hussain-Shah",
    "Yuan-Li",
    "Zhe-Zhang",
    "Zheng-Tao",
    "Zhenhao-Pan",
    "Zhibin-Wang",
    "Zhuoyan-Shi",
    "caffiendo",
    "ccwxl",
    "flyingbeecd",
    "huchangqiqi",
    "jerome-peng",
    "luss",
    "omstack",
    "otegami",
    "shangwei007",
    "shlei6067",
    "sjw1933",
    "tiankongbuqi",
    "xuexiaoganghs",
    "yangchunwanwusheng",
  ],
};

const CONTRIBUTOR_ALIASES: Record<string, string> = {
  gaoxueyu: "xueyugao",
  voong: "ruohangfeng",
  leiyanliang: "yanlianglei",
  liangxiangyu: "xiangyuliang",
  liuxiaohui: "xiaohuiliu",
  liyuan: "yuanli",
  panzhenhao: "zhenhaopan",
  rophy: "rophytsai",
  shizhuoyan: "zhuoyanshi",
  suige: "gesui",
  taozheng: "zhengtao",
  zhaofawei: "faweizhao",
  zhangzhe: "zhezhang",
  denislussier: "luss",
  beifu: "elodiefb",
  xinjielyu: "gavinlyu",
  sixiangao: "zuinuan123",
  qiqitianqing: "julycamellia",
  qqtqdev: "julycamellia",
};

export type ContributorRole =
  | "PMC Member"
  | "Committer"
  | "Significant Contributor"
  | "Contributor";

export type ContributorHighlight = {
  type: "pr" | "commit" | "issue" | "blog" | "event";
  ref: string;
  title: string;
  url: string;
  date: string;
  repo?: string;
};

type SnapshotUser = {
  login: string;
  avatarUrl: string | null;
  qualified?: boolean;
  since: string | null;
  firstSha: string | null;
  commits: number;
  prs: number;
  issues: number;
  years?: number[];
  highlights: ContributorHighlight[];
};

type ActivitySnapshot = {
  fetchedAt: string | null;
  repos: string[];
  users: Record<string, SnapshotUser>;
};

const snapshot = activitySnapshot as ActivitySnapshot;

type ContributorOverride = {
  name?: string;
  github?: string | null;
  avatarSrc?: string;
  avatarMode?: string | null;
  role?: ContributorRole;
  title?: string;
  searchAliases?: string[];
  extraHighlights?: ContributorHighlight[];
};

const CONTRIBUTOR_OVERRIDES: Record<string, ContributorOverride> = {
  adria0615: { name: "@Adria0615", github: "Adria0615" },
  alexguo: { name: "Alex Guo", github: "Chrosea" },
  carloschong: { github: "Carlos-Chong200" },
  caryhuang: { github: "caryhuang" },
  cedricvillemain: { name: "Cedric Villemain", github: "c2main" },
  dapengwang: { name: "Dapeng Wang", github: "w345731923" },
  faweizhao: {
    name: "Fawei Zhao",
    github: "faweizhao26",
    avatarSrc: "/images/contributors/fawei-zhao.jpeg",
  },
  gavinlyu: { name: "Gavin LYU", github: "GavinLYU-HighGo" },
  gesui: { name: "Ge Sui", github: "suige" },
  grantzhou: { github: "grantzhou" },
  hulinji: { github: null },
  imranzaheer: { github: "imranzaheer612" },
  jeromepeng: {
    name: "Jerome Peng",
    github: "jerome-peng",
    searchAliases: ["彭冲", "Peng Chong", "Jerome Peng", "jerome-peng"],
  },
  jiaoshuntian: { name: "Jiao Shuntian", github: "jiaoshuntian" },
  kangwang: { name: "Kang Wang", github: "wangkangbe" },
  lilywang: { github: null },
  martingerhardy: { github: "mgerhardy" },
  mingranfeng: { name: "Mingran Feng", github: "elipse-fmr" },
  oreoyang: { name: "Oreo Yang", github: "OreoYang" },
  pedrolopez: { name: "Pedro Lopez", github: "plopezsoftech" },
  pierreforstmann: { name: "Pierre Forstmann", github: "pierreforstmann" },
  renlizou: { github: "zourenli" },
  rophytsai: { name: "Rophy Tsai", github: "rophy" },
  rrrrhl: { github: "RRRRhl" },
  ruikesun: { name: "Ruike Sun", github: "highgo-sunrk" },
  ruohangfeng: { github: "Vonng" },
  shaolinchu: { github: "shaolinchu" },
  shawnyan: { github: "shawn0915" },
  shoubowang: { github: null },
  shuisentong: { github: null },
  stevenniu: { name: "Steven Niu", github: "bigplaice" },
  tian1220a: { name: "@tian1220A", github: "tian1220A" },
  xiaohuiliu: { name: "Xiaohui Liu", github: "hs-liuxh" },
  xiangyuliang: { name: "Xiangyu Liang", github: "balinorLiang" },
  xueyugao: { name: "Xueyu Gao", github: "gaoxueyu" },
  yanlianglei: {
    name: "Yanliang Lei",
    github: "msdnchina",
    searchAliases: ["类延良", "Yanliang Lei", "msdnchina"],
  },
  yasirhussainshah: {
    name: "Yasir Hussain Shah",
    github: "yasir-hussain-shah",
  },
  yuanli: { name: "Yuan Li", github: "yuanyl630" },
  zhezhang: { name: "Zhe Zhang", github: "zhangzhe" },
  zhengtao: { name: "Zheng Tao", github: "NotHimmel" },
  zhenhaopan: { name: "Zhenhao Pan", github: "panzhenhao" },
  zhibinwang: { github: "killerwzb" },
  zhuoyanshi: { name: "Zhuoyan Shi", github: "shizhuoyan" },
  zuinuan123: { name: "Sixian Gao", github: "zuinuan123" },
  amberwww1: { github: "Amberwww1" },
  shlei6067: {
    name: "Shang Lei",
    github: "shlei6067",
    avatarSrc: "/images/evangelists/avatars/shang-lei.jpg",
  },
  liuhuayang: {
    name: "Liu Huayang",
    github: null,
    avatarSrc: "/images/evangelists/avatars/liu-huayang.jpg",
  },
  shanjia: {
    name: "Shan Jia",
    github: null,
    avatarSrc: "/images/evangelists/avatars/shan-jia.jpg",
  },
  tangcheng: { name: "Tang Cheng", github: null },
  yinhaiwen: {
    name: "Yin Haiwen",
    github: "Haiwen-Yin",
    avatarSrc: "/images/evangelists/avatars/yin-haiwen.jpg",
  },
  sjw1933: { name: "Shi Jiawei", github: "sjw1933" },
  aias00: { github: "Aias00" },
  julycamellia: {
    name: "qqtq-dev",
    github: "qqtq-dev",
    searchAliases: ["qiqitianqing", "July-Camellia", "柒柒天晴", "qqtq"],
    extraHighlights: [
      {
        type: "blog",
        ref: "BLOG",
        title:
          "PL/iSQL 迁移的第二道坎：嵌套子函数、%TYPE、%ROWTYPE 与 OUT 参数实测",
        url: "https://www.ivorysql.org/zh/blog/plisql-nested-functions-types-out-parameters",
        date: "2026-10-29",
      },
      {
        type: "blog",
        ref: "BLOG",
        title: "VACUUM FULL 之后 ROWID 就废了？IvorySQL 兼容性实测",
        url: "https://www.ivorysql.org/zh/blog/ivorysql-rowid-vacuum-full",
        date: "2026-10-08",
      },
      {
        type: "blog",
        ref: "BLOG",
        title: "空字符串到底是不是 NULL？IvorySQL 兼容性实测",
        url: "https://www.ivorysql.org/zh/blog/ivorysql-empty-string-null",
        date: "2026-09-24",
      },
    ],
  },
  muzzammil242: { github: "Muzzammil242" },
  r0cking666: { github: "R0CKing666" },
  wang1rrr: { github: "Wang1rrr" },
  yuky499: { github: "Yuky-499" },
  z95cmyk: { github: "Z95-Cmyk" },
  fiyo: {
    name: "Jack Ge",
    github: "fiyo",
    avatarSrc: "/images/evangelists/avatars/ge-yunjie.png",
  },
  shunwah: {
    name: "ShunWah",
    github: "shunwah",
    avatarSrc: "/images/evangelists/avatars/ma-shunhua.jpg",
    searchAliases: ["马顺华", "ShunWah", "shunwah"],
  },
  weibo: {
    name: "Wei Bo",
    github: null,
    avatarSrc: "/images/evangelists/avatars/wei-bo.jpg",
  },
  wublabdubdub: {
    name: "Zhang Chen",
    github: "wublabdubdub",
    avatarSrc: "/images/evangelists/avatars/zhang-chen.png",
  },
  wuliang: {
    name: "Wu Liang",
    github: null,
    avatarSrc: "/images/evangelists/avatars/wu-liang.jpg",
  },
  yangyu: {
    name: "Yang Yu",
    github: null,
    avatarSrc: "/images/evangelists/avatars/yang-yu.jpg",
  },
  cuipeng: {
    name: "Cui Peng",
    github: null,
    avatarSrc: "/images/evangelists/avatars/cui-peng.jpg",
  },
  laizhiming: {
    name: "Lai Zhiming",
    github: null,
    avatarSrc: "/images/evangelists/avatars/lai-zhiming.png",
  },
  liketoochao: {
    name: "Fu Chao",
    github: "liketoochao",
    avatarSrc: "/images/evangelists/avatars/fu-chao.jpg",
    searchAliases: ["付超", "Fu Chao", "liketoochao"],
  },
  liuzhilong: {
    name: "Liu Zhilong",
    github: null,
    avatarSrc: "/images/evangelists/avatars/liu-zhilong.jpg",
    searchAliases: ["刘智龙", "Liu Zhilong"],
  },
  xufugui: {
    name: "Xu Fugui",
    github: null,
    avatarSrc: "/images/evangelists/avatars/xu-fugui.jpg",
  },
  yangxiangbo: {
    name: "Yang Xiangbo",
    github: null,
    avatarSrc: "/images/evangelists/avatars/yang-xiangbo.jpg",
    searchAliases: ["杨向博", "Nickyoung", "Yang Xiangbo"],
  },
};

function normalizeContributorId(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();
}

function looksLikeGithubHandle(value: string): boolean {
  return /^[a-z0-9-]+$/.test(value);
}

function slugBeautyScore(value: string): number {
  let score = 0;
  if (/[-_]/.test(value)) score += 2;
  if (/[A-Z]/.test(value.slice(1))) score += 2;
  if (!looksLikeGithubHandle(value)) score += 1;
  return score;
}

function humanizeContributorName(value: string): string {
  if (/^[a-z0-9]+$/.test(value)) return `@${value}`;

  const words = value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/);

  return words
    .map((word) => {
      if (!word) return word;
      if (word === word.toUpperCase()) return word;
      if (/^[a-z0-9]+$/.test(word))
        return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
      return word;
    })
    .join(" ");
}

export type Contributor = {
  id: string;
  slug: string;
  serial: number;
  name: string;
  github: string | null;
  avatarSrc: string | null;
  avatarMode: string | null;
  role: ContributorRole;
  title: string | null;
  searchAliases?: string[];
  years: number[];
  latestYear: number;
  earliestYear: number;
  since: string;
  firstSha: string | null;
  sealSeed: string;
  stats: {
    commits: number;
    prs: number;
    issues: number;
    total: number;
  };
  highlights: ContributorHighlight[];
};

const contributorMap = new Map<
  string,
  {
    id: string;
    displaySlug: string;
    github: string | null;
    years: Set<number>;
    slugScore: number;
  }
>();

Object.entries(CONTRIBUTORS_BY_YEAR).forEach(([year, slugs]) => {
  slugs.forEach((slug) => {
    const normalizedId = normalizeContributorId(slug);
    const canonicalId = CONTRIBUTOR_ALIASES[normalizedId] || normalizedId;
    const existing = contributorMap.get(canonicalId) || {
      id: canonicalId,
      displaySlug: slug,
      github: null,
      years: new Set<number>(),
      slugScore: slugBeautyScore(slug),
    };

    const nextScore = slugBeautyScore(slug);
    if (nextScore > existing.slugScore) {
      existing.displaySlug = slug;
      existing.slugScore = nextScore;
    }

    if (looksLikeGithubHandle(slug) && !existing.github) {
      existing.github = slug;
    }

    existing.years.add(Number(year));
    contributorMap.set(canonicalId, existing);
  });
});

// Build lookup of already-mapped GitHub logins so org-wide qualified contributors
// merge cleanly into existing manual entries without duplicates.
const existingIdByGithub = new Map<string, string>();
contributorMap.forEach((item) => {
  const override = CONTRIBUTOR_OVERRIDES[item.id] || {};
  const gh = Object.prototype.hasOwnProperty.call(override, "github")
    ? (override.github ?? null)
    : (item.github ?? null);
  if (gh) {
    existingIdByGithub.set(gh.toLowerCase(), item.id);
  }
});

// Auto-merge qualified contributors discovered across all public IvorySQL org repos
Object.values(snapshot.users).forEach((activity) => {
  if (!activity.qualified || !activity.login) return;
  const loginLower = activity.login.toLowerCase();
  const normalizedLogin = normalizeContributorId(activity.login);
  const canonicalFromAlias = CONTRIBUTOR_ALIASES[normalizedLogin];
  const matchedId =
    existingIdByGithub.get(loginLower) ||
    (canonicalFromAlias && contributorMap.has(canonicalFromAlias)
      ? canonicalFromAlias
      : null) ||
    (contributorMap.has(normalizedLogin) ? normalizedLogin : null);

  const activityYears =
    activity.years && activity.years.length > 0
      ? activity.years
      : activity.since
        ? [Number(activity.since.slice(0, 4))]
        : [new Date().getFullYear()];

  if (matchedId) {
    const existing = contributorMap.get(matchedId)!;
    activityYears.forEach((y) => {
      if (y >= 2020 && y <= 2030) existing.years.add(y);
    });
    if (!existing.github) {
      existing.github = activity.login;
    }
    return;
  }

  const newId = canonicalFromAlias || normalizedLogin;
  const yearsSet = new Set<number>();
  activityYears.forEach((y) => {
    if (y >= 2020 && y <= 2030) yearsSet.add(y);
  });
  if (yearsSet.size === 0) yearsSet.add(new Date().getFullYear());

  contributorMap.set(newId, {
    id: newId,
    displaySlug: activity.login,
    github: activity.login,
    years: yearsSet,
    slugScore: slugBeautyScore(activity.login),
  });
  existingIdByGithub.set(loginLower, newId);
});

function toUrlSlug(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolveRole(overrideRole: ContributorRole | undefined): ContributorRole {
  return overrideRole || "Contributor";
}

const rawContributors = Array.from(contributorMap.values()).map((item) => {
  const override = CONTRIBUTOR_OVERRIDES[item.id] || {};
  const years = Array.from(item.years).sort((a, b) => b - a);
  const earliestYear = years[years.length - 1];
  const github = Object.prototype.hasOwnProperty.call(override, "github")
    ? (override.github ?? null)
    : (item.github ?? null);

  const activity = github
    ? snapshot.users[github.toLowerCase()] || null
    : null;

  const commits = activity?.commits ?? 0;
  const prs = activity?.prs ?? 0;
  const issues = activity?.issues ?? 0;
  const extraHighlights = override.extraHighlights ?? [];
  const mergedHighlights = [...(activity?.highlights ?? []), ...extraHighlights].sort(
    (a, b) => (b.date || "").localeCompare(a.date || ""),
  );
  const total = commits + prs + issues + extraHighlights.length;
  const role = resolveRole(override.role);
  const since = activity?.since || String(earliestYear);
  const firstSha = activity?.firstSha || null;
  const name = override.name || humanizeContributorName(item.displaySlug);

  return {
    id: item.id,
    slugBase: toUrlSlug(github || item.id) || item.id,
    name,
    github,
    avatarSrc: override.avatarSrc || activity?.avatarUrl || null,
    avatarMode: override.avatarMode || null,
    role,
    title: override.title || null,
    searchAliases: override.searchAliases,
    years,
    latestYear: years[0],
    earliestYear,
    since,
    firstSha,
    sealSeed: firstSha || github || item.id,
    stats: {
      commits,
      prs,
      issues,
      total,
    },
    highlights: mergedHighlights,
  };
});

// Assign chronological serial numbers (earliest contributors get lower numbers)
const serialOrder = [...rawContributors].sort((left, right) => {
  if (left.earliestYear !== right.earliestYear) {
    return left.earliestYear - right.earliestYear;
  }
  if (left.since !== right.since) {
    return left.since.localeCompare(right.since);
  }
  if (right.stats.total !== left.stats.total) {
    return right.stats.total - left.stats.total;
  }
  return left.id.localeCompare(right.id);
});

const serialById = new Map<string, number>();
serialOrder.forEach((item, index) => {
  serialById.set(item.id, index + 1);
});

// Deduplicate URL slugs safely
const usedSlugs = new Set<string>();
const slugById = new Map<string, string>();
serialOrder.forEach((item) => {
  let candidate = item.slugBase;
  if (usedSlugs.has(candidate)) {
    candidate = `${item.slugBase}-${serialById.get(item.id)}`;
  }
  usedSlugs.add(candidate);
  slugById.set(item.id, candidate);
});

const ROLE_WEIGHT: Record<ContributorRole, number> = {
  "PMC Member": 0,
  Committer: 1,
  "Significant Contributor": 2,
  Contributor: 3,
};

export const contributors: Contributor[] = rawContributors
  .map((item) => ({
    id: item.id,
    slug: slugById.get(item.id) || item.id,
    serial: serialById.get(item.id) || 1,
    name: item.name,
    github: item.github,
    avatarSrc: item.avatarSrc,
    avatarMode: item.avatarMode,
    role: item.role,
    title: item.title,
    searchAliases: item.searchAliases,
    years: item.years,
    latestYear: item.latestYear,
    earliestYear: item.earliestYear,
    since: item.since,
    firstSha: item.firstSha,
    sealSeed: item.sealSeed,
    stats: item.stats,
    highlights: item.highlights,
  }))
  .sort((left, right) => {
    if (ROLE_WEIGHT[left.role] !== ROLE_WEIGHT[right.role]) {
      return ROLE_WEIGHT[left.role] - ROLE_WEIGHT[right.role];
    }
    if (right.stats.total !== left.stats.total) {
      return right.stats.total - left.stats.total;
    }
    if (right.latestYear !== left.latestYear) {
      return right.latestYear - left.latestYear;
    }
    const leftName = left.name.replace(/^@/, "").toLowerCase();
    const rightName = right.name.replace(/^@/, "").toLowerCase();
    return leftName.localeCompare(rightName);
  });

export const contributorYears: number[] = Array.from(
  new Set(contributors.flatMap((c) => c.years)),
).sort((a, b) => b - a);

export const contributorRoles: ContributorRole[] = (
  [
    "PMC Member",
    "Committer",
    "Significant Contributor",
    "Contributor",
  ] as ContributorRole[]
).filter((role) => contributors.some((item) => item.role === role));

export const contributorsSnapshotFetchedAt: string | null = snapshot.fetchedAt;

export function formatSerial(serial: number): string {
  return String(serial).padStart(4, "0");
}

export function getContributorBySlug(slug: string): Contributor | undefined {
  const normalized = slug.toLowerCase();
  return contributors.find(
    (item) =>
      item.slug.toLowerCase() === normalized ||
      item.id.toLowerCase() === normalized ||
      (item.github && item.github.toLowerCase() === normalized),
  );
}
