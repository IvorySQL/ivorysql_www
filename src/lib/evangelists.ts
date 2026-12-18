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

export interface InterviewQA {
  questionZh: string;
  questionEn: string;
  answerZh: string;
  answerEn: string;
}

export interface EvangelistInterview {
  /** ISO date string when published, or null while in preparation */
  publishedAt: string | null;
  bioZh: string;
  bioEn: string;
  quoteZh?: string;
  quoteEn?: string;
  introZh?: string;
  introEn?: string;
  qa: InterviewQA[];
}

export interface EnrichedEvangelistInterview {
  publishedAt: string | null;
  bio: string;
  quote: string | null;
  intro: string | null;
  qa: {
    question: string;
    answer: string;
  }[];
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
  interview?: EvangelistInterview;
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
  interview: EnrichedEvangelistInterview | null;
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
    avatarSrc: "/images/evangelists/avatars/shang-lei.jpg",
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
    interview: {
      publishedAt: "2026-12-18",
      bioZh:
        "IvorySQL 2026 首位达标的高级布道者，长期活跃于 PostgreSQL 与 IvorySQL 技术社区。既深度参与社区系列直播与线下 Meetup 策划主持，也持续输出 PostgreSQL 内核与 IvorySQL Oracle 兼容架构剖析文章，并多次向 IvorySQL 主仓库提交功能建议与缺陷反馈。",
      bioEn:
        "The first qualified 2026 IvorySQL Senior Evangelist and a long-time active voice in the PostgreSQL and IvorySQL communities. He organizes and hosts community livestreams and meetups, authors deep-dive analyses on PostgreSQL internals and IvorySQL's Oracle compatibility architecture, and actively contributes issues and feature proposals.",
      quoteZh: "兼容不是一句承诺，是一份可以逐层验收的清单。",
      quoteEn:
        "Compatibility is not a promise—it is a checklist that can be verified layer by layer.",
      introZh:
        "作为 2026 年首位迈过 300 分门槛的 IvorySQL 高级布道者，尚雷在一年内参与策划了 8 场系列直播与城市 Meetup，同时写出了多篇关于 PG 19 与 IvorySQL 6.0 架构兼容的硬核文章。本期专访，我们邀请他从「活动组织者」与「技术观察者」的双视角，聊聊国内数据库圈的真实变化与对开源社区的建议。",
      introEn:
        "As the first 2026 IvorySQL Senior Evangelist to pass the 300-point milestone, Shang Lei helped organize 8 livestreams and city meetups while writing deep technical analyses on PostgreSQL 19 and IvorySQL 6.0. In this interview, he shares insights from both organizer and technical observer perspectives.",
      qa: [
        {
          questionZh:
            "最初是在什么契机或业务场景下接触到 IvorySQL 的？当时对它最真实的第一印象是什么（包括最初的疑虑或顾虑）？",
          questionEn:
            "What first brought you to IvorySQL, and what was your honest initial impression—including any early doubts or concerns?",
          answerZh:
            "2023 年 PG 分会南京大会上，我受邀担任主持人，第一次接触 IvorySQL 并与社区伙伴交流。最初的第一印象是社区氛围比较开放、团队愿意倾听反馈；同时我也有一些顾虑，主要是 Oracle 兼容能力到底能做到什么程度、生态和落地案例是否足够成熟。交流后，这些顾虑有所缓解，也让我对 IvorySQL 产生了更多好奇和好感。",
          answerEn:
            "I first encountered IvorySQL at the 2023 PG China Nanjing Conference, where I was invited to host and spoke with community members. My initial impression was that the community felt open and eager to listen to feedback, though I did wonder how deep its Oracle compatibility went and how mature its ecosystem and production cases were. Those conversations eased many of my concerns and sparked genuine curiosity.",
        },
        {
          questionZh:
            "这一年在实测、写文章、做分享或提 Issue/PR 的过程中，让你印象最深的一个技术细节、惊喜点，或者踩过的坑是什么？",
          questionEn:
            "Over the past year of testing, writing, speaking, or filing issues/PRs, what technical detail, pleasant surprise, or pitfall left the deepest impression on you?",
          answerZh:
            "印象最深的是我之前提的一个 Oracle 兼容性 Issue，涉及某个函数/语法在迁移场景下的行为差异。提完后社区响应比较快，经过沟通和验证后得到修复，这让我对 IvorySQL 的兼容性落地更有信心。另一个惊喜是它跟进 PG 新版本比较紧，新版本特性很快就能用上，同时还针对 Oracle 兼容做了增强。踩坑方面主要是版本升级时需要注意兼容性回归验证。",
          answerEn:
            "What impressed me most was an Oracle compatibility issue I filed regarding behavioral differences in a migration scenario. The community responded quickly, verified the case, and shipped a fix—which gave me real confidence in IvorySQL's compatibility execution. Another pleasant surprise is how closely it tracks new PostgreSQL releases while continuing to strengthen Oracle compatibility. As for pitfalls, careful compatibility regression testing during version upgrades is always essential.",
        },
        {
          questionZh:
            "写深度实测、准备直播和线下分享其实非常消耗精力，是什么驱动你一直持续在 IvorySQL 社区投入？有没有哪次互动或读者反馈让你觉得特别值？",
          questionEn:
            "Writing deep-dive tests and preparing talks takes real energy. What keeps you investing in the IvorySQL community, and what moment of feedback made it especially worthwhile?",
          answerZh:
            "持续投入的动力主要来自社区的同频和响应速度。我提建议或疑问时，通常很快能得到反馈，沟通成本低，这让我愿意继续写实测、做分享。印象特别深的是 2026 年和社区一起做 PG 30 周年系列直播，这是我第一次做系列活动，经验不多，但社区给了很多支持，还让我参与设计直播内容，自主性很大。某场直播后有位观众根据内容去试了某个功能，并回来反馈问题，那一刻我觉得这些投入确实能帮到人，特别值。",
          answerEn:
            "What keeps me going is being on the same wavelength with the community and its fast responsiveness. Suggestions and questions get quick, low-friction feedback. A standout memory was co-organizing the 2026 PG 30th-Anniversary livestream series—it was my first time running a multi-episode series, and the community gave me full support and creative freedom. When an attendee tried a feature right after a session and came back with real feedback, I felt every hour invested was completely worth it.",
        },
        {
          questionZh:
            "如果现在给你一张「最高优先级需求直通票」，你最希望 IvorySQL 下一个大版本优先补齐哪项能力，或者在文档、工具链、社区协作上改进哪一点？",
          questionEn:
            "If you had one top-priority ticket for the next major release of IvorySQL, what capability—or improvement to docs, tooling, or community workflow—would you ask for first?",
          answerZh:
            "如果只有一张票，我会投给面向 Oracle 迁移的运维文档体系。作为 DBA，我在实际使用中最常卡住的不是功能有没有，而是遇到问题时缺少可查的对照说明，比如某个 Oracle 语法/函数在 IvorySQL 中的等价写法、参数差异、迁移后性能回归怎么排查。希望下一个大版本能把这类文档做成结构化、可检索的专题，并通过文档 SIG、Issue 标签和贡献模板让社区一起维护。工具链方面可以作为第二步，优先做一个轻量的兼容性检查和迁移评估工具，先把“能不能迁、哪里要改”说清楚。这样对 DBA 和开发的实际效率提升最直接。",
          answerEn:
            "If I had one ticket, I would invest it in a structured operations & migration documentation hub for Oracle users. As a DBA, the biggest blocker in practice is rarely whether a feature exists, but finding clear reference comparisons—equivalent syntax, parameter differences, and post-migration performance troubleshooting. Making this searchable and community-maintained via a Docs SIG would be huge, followed by a lightweight compatibility checker and migration assessment tool so teams immediately know what can migrate and what needs changes.",
        },
        {
          questionZh:
            "你今年既策划参与了 8 场 PG 30 周年系列直播与南京 Meetup，又写了《IvorySQL 6.0“100% 兼容”到底兼容哪一层》这样的硬核文章。站在「社区活动组织者」和「技术观察者」两个角度看，今年国内数据库圈对 PostgreSQL 与 Oracle 兼容的真实诉求发生了哪些变化？",
          questionEn:
            "You organized 8 PG 30th-anniversary livestreams/meetups and wrote deep technical analyses like 'What Layer Does IvorySQL 6.0 Compatibility Really Cover?'. From both organizer and technical observer perspectives, how have expectations around PostgreSQL and Oracle compatibility changed this year?",
          answerZh:
            "我从两个角度说。\n\n第一个是活动组织者的角度。8 场直播加南京 Meetup 跑下来，我最深的感受不是来了多少人，是大家提问的性质变了。前两年问的是“IvorySQL 是什么”“和 PG 什么关系”“能不能替代 Oracle”，今年问的全是具体的：“我这个 PL/SQL 包能不能直接跑”“某个系统视图对不上怎么办”“迁完之后执行计划变了怎么排查”。从“要不要用”变成“我这个场景行不行”，这说明用户已经从了解阶段走到落地阶段了。另外参会人群也在扩，以前主要是 DBA 和架构师，现在开发者、ISV、集成商越来越多——兼容这件事，已经从运维话题变成了应用改造话题。\n\n第二个是技术观察者的角度。我写《IvorySQL 6.0“100% 兼容”到底兼容哪一层》那篇文章，其实也是一次需求侧的调研。我发现用户对“100% 兼容”这句话的态度彻底变了：以前是当承诺听，现在是当待验证的声明听，第一反应是追问——语法层？PL/SQL 层？系统视图层？还是行为语义层，比如隐式转换、NULL 处理、执行计划？也就是说，诉求从“有没有这个功能”，变成了“行为一致不一致、能不能被验证”。用户开始要证据，不要口号。\n\n所以我的判断是：过去大家在争“PG 能不能替掉 Oracle”，今年在谈“PG 怎么把这件事做得更好”。前者是替代焦虑，后者是工程自信。兼容性这个词，也从一个卖点，变成了一个验收项。",
          answerEn:
            "I see this from two angles.\n\nFirst, as an event organizer: across 8 livestreams and the Nanjing Meetup, the biggest shift wasn't attendance—it was the nature of the questions. Two years ago people asked 'What is IvorySQL?' Now they ask specifics: 'Will my PL/SQL package run as-is?' 'What if a system view differs?' 'How do I diagnose a plan regression after migration?' Users have moved from awareness to production rollout, and the audience has expanded from DBAs to developers, ISVs, and integrators.\n\nSecond, as a technical observer: writing my IvorySQL 6.0 compatibility-layer article showed me that users no longer take '100% compatible' as a marketing promise—they treat it as a verifiable claim across syntax, PL/SQL, system views, and behavioral semantics like implicit casting and NULL handling. Users want evidence, not slogans.\n\nIn short, the conversation has shifted from replacement anxiety to engineering confidence—and compatibility has evolved from a selling point into an acceptance checklist.",
        },
        {
          questionZh:
            "对于正在观望 Oracle 替代、或者刚从 PostgreSQL 生态看过来想参与社区的新朋友，你会建议他们从哪一步开始？如果用一句话总结你眼中的 IvorySQL（或送给 2026 开源数据库同行的一句话），你会怎么说？",
          questionEn:
            "For engineers evaluating Oracle migration or coming from the PostgreSQL ecosystem who want to join IvorySQL, where should they start? And how would you summarize IvorySQL in one sentence?",
          answerZh:
            "如果你在观望 Oracle 替代，我的建议是别一上来就谈整体迁移，先挑一个最小的、真实但不太致命的模块跑一遍。挑那种存储过程多、用了 Oracle 特有语法的小系统，把踩到的不兼容点全记下来。这一步的价值不在于迁成功，而在于你能拿到一份自己的兼容性清单——哪些能过、哪些要改、哪些改不动。有了这份清单，你才有资格判断能不能替，不然永远只能听别人说。\n\n如果你是从 PG 生态过来、想参与社区的新朋友，从提第一个 Issue 开始就行。不用等发现大问题，试用中任何一处“和预期不一样”都可以提。我自己就是这么进来的，提了几个兼容性的 Issue，社区响应很快，问题闭环了，人也熟了。开源社区的门槛从来不是代码能力，是你愿不愿意把问题说出来。\n\n一句话总结我眼中的 IvorySQL：兼容不是一句承诺，是一份可以逐层验收的清单。",
          answerEn:
            "If you're evaluating Oracle migration, don't start with a full-scale migration plan—pick one small, real, non-critical module rich in stored procedures and Oracle-specific syntax, run it end-to-end, and log every incompatibility. That gives you your own verified compatibility checklist instead of relying on hearsay.\n\nIf you're coming from the PostgreSQL ecosystem and want to get involved, just file your first issue—any unexpected behavior during testing counts. The barrier to open source is never coding skill; it's whether you're willing to speak up.\n\nIvorySQL in one sentence: Compatibility is not a promise—it is a checklist that can be verified layer by layer.",
        },
      ],
    },
  },
  {
    id: "ma-shunhua",
    nameZh: "马顺华",
    nameEn: "ShunWah",
    titleZh: "IvorySQL 社区高级布道者 · 数据库界华少",
    titleEn: "IvorySQL Senior Evangelist · ShunWah",
    tier: "senior",
    points: 310,
    qualifiedDate: "2026-07-15",
    github: "shunwah",
    avatarSrc: "/images/evangelists/avatars/ma-shunhua.jpg",
    authorAliases: ["马顺华", "ShunWah", "shunwah"],
    eventSlugs: ["event-202623", "event-202617", "event-202615"],
    externalContributions: [],
    interview: {
      publishedAt: "2026-12-18",
      bioZh:
        "IvorySQL 社区高级布道者，江湖人称“数据库界华少”。从第八届 PG 大会听吕新杰博士讲 IvorySQL 开始关注这个项目，2026 年在杭州、重庆 Meetup 带来《PostgreSQL × AI Sandbox》实战分享，坐进 IvorySQL 5.6 新特性直播用 PGNexus 沙盒带大家现场动手；官网博客写下了国内镜像 30 秒加速、原生 PG 18.4 镜像同步、PGNexus 沙盒测内核补丁等多篇上手实录。主理公众号「shunwah星辰数智社」，擅长把“装不上、拉不动、跑不通”拆成能照抄的步骤，让第一次上手少卡一会儿。",
      bioEn:
        "IvorySQL Senior Evangelist (ShunWah). He began following IvorySQL after hearing Dr. Xinjie Lyu speak at the 8th PG China Conference, and in 2026 delivered hands-on 'PostgreSQL × AI Sandbox' talks at the Hangzhou and Chongqing meetups as well as live PGNexus demos for IvorySQL 5.6. He runs the 'shunwah星辰数智社' technical channel and specializes in turning installation and setup friction into copy-pasteable guides so newcomers succeed on their very first try.",
      quoteZh: "开源数据库不缺功能，缺的是让第一次跑通的时间越来越短。",
      quoteEn:
        "Open-source databases don't lack features—what they need is making the time to a user's first successful run shorter and shorter.",
      introZh:
        "从 30 秒搞定国内镜像拉取，到不装库用 PGNexus 沙盒实测内核补丁，马顺华（ShunWah）的分享始终直击一线工程师「省时间、少踩坑」的痛点。本期专访，我们和他聊聊如何把开源数据库的上手门槛真正打下来。",
      introEn:
        "From 30-second mirror pulls to testing kernel patches in PGNexus without local installs, ShunWah's work consistently targets real-world developer friction. In this interview, we explore how lowering onboarding barriers accelerates open-source database adoption.",
      qa: [
        {
          questionZh:
            "最初是在什么契机或业务场景下接触到 IvorySQL 的？当时对它最真实的第一印象是什么（包括最初的疑虑或顾虑）？",
          questionEn:
            "What first brought you to IvorySQL, and what was your honest initial impression—including any early doubts or concerns?",
          answerZh:
            "第一次接触是在杭州第八届 PG 大会。会后我写过一篇《解锁开源生态力量：第八届PG大会“双丰收”记》，其中吕新杰博士的演讲《IvorySQL 项目历程与 v5.0 新功能解析》印象最深——他把项目历程、功能迭代，以及对 PostgreSQL 社区的贡献都讲了一遍。\n\n说实话，最初听到一个新分支，第一反应有点戒备：是不是又一个“加了 Oracle 兼容标签”的壳？听完演讲后的改观是：它一边跟着 PostgreSQL 上游节奏走，一边把 Oracle 兼容做成实实在在可用的选项，两边都不是摆设。第一印象就一句：它不是另起炉灶，是在 PG 主干旁给要做迁移的人修了一条匝道。",
          answerEn:
            "I first learned about IvorySQL at the 8th PG Conference in Hangzhou, where Dr. Xinjie Lyu's talk on IvorySQL's history, v5.0 features, and upstream PostgreSQL contributions left a deep impression.\n\nHonestly, my first instinct upon hearing about a new fork was skepticism—was it just another wrapper with an 'Oracle-compatible' label? What changed my mind was seeing that it genuinely tracks upstream PostgreSQL while making Oracle compatibility a practical, usable option. My takeaway in one line: it doesn't reinvent the highway—it builds an on-ramp right next to the PostgreSQL mainline for teams migrating over.",
        },
        {
          questionZh:
            "这一年在实测、写文章、做分享或社区交流的过程中，让你印象最深的一个技术细节、惊喜点，或者踩过的坑是什么？",
          questionEn:
            "Over the past year of testing, writing, speaking, or community discussions, what technical detail, pleasant surprise, or pitfall left the deepest impression on you?",
          answerZh:
            "印象最深的是让很多人开始认识 IvorySQL 的那篇《等了20分钟镜像没拉完？国内源30秒搞定IvorySQL+避坑指南》——起因很朴素：同一台机器、同一个镜像，默认源等了 20 分钟没拉完，换国内源 30 秒就跑起来了。一开始以为是网差，一查才发现是默认镜像源在境外，再加上版本 tag 没对上。这篇给我两个教训：一是“拉不动”别先怪网络；二是写文章得把可复现的步骤摆出来，少让人干等。\n\n另一个惊喜点是 PG 18.4 镜像的同步速度——上游发了，IvorySQL 很快就有对应的镜像。对要跟着升 PG 的人来说，这种“不排队”的体验比堆功能更让人安心。",
          answerEn:
            "The moment that stood out most led to my guide on pulling IvorySQL in 30 seconds via domestic mirrors: on the exact same machine, the default registry stalled for 20 minutes, while switching mirrors got it running in 30 seconds. That taught me two things—don't immediately blame your network, and always publish reproducible steps so readers don't waste time waiting.\n\nAnother pleasant surprise was how fast IvorySQL synced native PG 18.4 container images after upstream release. For teams tracking PostgreSQL upgrades, not having to wait in line is even more reassuring than piling on extra features.",
        },
        {
          questionZh:
            "写深度实测、准备直播和线下分享其实非常消耗精力，是什么驱动你一直持续在 IvorySQL 社区投入？有没有哪次互动或读者反馈让你觉得特别值？",
          questionEn:
            "Writing hands-on guides and preparing livestreams and meetups takes real energy. What keeps you investing in the IvorySQL community, and what feedback made it feel most worthwhile?",
          answerZh:
            "说实话不靠意志力，靠“省时间”的即时报答。我选题有一个坏习惯：自己卡在哪就写哪——所以我写的每一篇，基本都替下一个人把同一个坑填掉了。\n\n最值的是有人按步骤跑通，或者回来问一句“我这步怎么和你不一样”——这说明文章确实被照着做了，而不是被划过。线上直播和线下 Meetup 很耗精力，但它们把“步骤”变成了能带人一起走一遍的东西，反馈也最直接，这是我愿意继续投的原因。",
          answerEn:
            "Honestly, it's not willpower—it's the immediate payoff of saving people time. Whenever I get stuck on something, I write about it so the next engineer doesn't hit the same pothole.\n\nThe best feeling is when someone follows the guide and gets it working, or asks why one step behaved differently for them—that proves they actually ran it instead of just scrolling past. Livestreams and meetups turn written steps into live walkthroughs with direct feedback, which keeps me coming back.",
        },
        {
          questionZh:
            "如果现在给你一张「最高优先级需求直通票」，你最希望 IvorySQL 下一个大版本优先补齐哪项能力，或者在文档、工具链、社区协作上改进哪一点？",
          questionEn:
            "If you had one top-priority ticket for the next major release of IvorySQL, what capability—or improvement to docs, tooling, or community workflow—would you ask for first?",
          answerZh:
            "请给一个「Oracle 兼容性支持矩阵 + 迁移自查清单」：把函数、语法、数据类型、PL/SQL 这些都按特性列出来，标清“支持的版本 / 写法示例 / 已知限制”，一页可搜。\n\n原因很直接：决定要不要迁的人，关心的从来不是“有没有”，而是“到我这一版有没有、有没有坑”。现在这些信息散在 release note、博客和群里，翻起来很累；把它们做成一张官方可查的矩阵，比增加十个新特性都更能帮到正要动手的人。其次希望国内镜像与下载资源能进官网官方入口，省得每个人都得先搜“国内源怎么配”。",
          answerEn:
            "I would ask for an official, searchable 'Oracle Compatibility Matrix + Migration Self-Check List' covering functions, syntax, data types, and PL/SQL—clearly marking supported versions, examples, and known limitations on one page.\n\nTeams deciding whether to migrate don't just want to know if a feature exists—they want to know whether it works in their target version and what caveats to expect. Putting that in one official matrix helps practitioners more than ten new features. Second, adding domestic mirror instructions directly to the official download page would save newcomers from having to search for mirror configs.",
        },
        {
          questionZh:
            "你的几篇高热度文章（国内镜像 30 秒拉取、PG18.4 镜像、PGNexus 沙盒测补丁）都非常贴近一线工程「省时间、少踩坑」的痛点。你平时是怎么发现这些选题的？在推广开源数据库时，你觉得「把上手门槛打下来」有多重要？",
          questionEn:
            "Your most popular guides—fast domestic mirrors, PG 18.4 images, and PGNexus patch sandboxes—all solve practical time-saving pain points. How do you pick these topics, and how critical is lowering the onboarding barrier when growing an open-source database?",
          answerZh:
            "选题来源就一句：被自己烦到的那一刻。镜像拉不动、不敢升 PG、想测个内核补丁又不想装整套库——这些全是自己嫌麻烦时发现的。\n\n我觉得“把门槛打下来”不是新手关怀，是留存问题：用户第一次成功跑起来要花几分钟，决定他还愿不愿意有第二次。功能再全，第一次三十分钟卡死，人就走了。所以我的文章只盯一件事：把从零到跑通的时间压短，步骤要能照抄。国内镜像、PG 18.4 镜像、PGNexus 沙盒，都是同一个路子。",
          answerEn:
            "Every topic comes from one moment: the second something annoys me—slow image pulls, hesitation to upgrade PG, or wanting to test a kernel patch without a full local install.\n\nLowering the barrier isn't just 'beginner friendliness'—it's a retention problem. How many minutes it takes a user to get their first successful run determines whether they ever come back for a second try. No matter how rich the features are, if someone gets stuck for 30 minutes on day one, they leave. All my guides focus on one goal: shrinking time-to-first-run with copy-pasteable steps.",
        },
        {
          questionZh:
            "对于正在观望 Oracle 替代、或者刚从 PostgreSQL 生态看过来想参与社区的新朋友，你会建议他们从哪一步开始？如果用一句话总结你眼中的 IvorySQL（或送给 2026 开源数据库同行的一句话），你会怎么说？",
          questionEn:
            "For engineers evaluating Oracle migration or coming from the PostgreSQL ecosystem who want to join IvorySQL, where should they start? And how would you summarize IvorySQL in one sentence?",
          answerZh:
            "对还在观望、或刚从 PostgreSQL 生态看过来的新朋友：别从编译源码和读文档开始，先花十分钟跑一次——用 PGNexus 沙盒开一个，或者用国内源拉个镜像起来，跑通了再谈选型。\n\n一句话总结：开源数据库不缺功能，缺的是让第一次跑通的时间越来越短。",
          answerEn:
            "For newcomers evaluating IvorySQL or coming from PostgreSQL: don't start by compiling from source or reading thick manuals—spend ten minutes running it first via a PGNexus sandbox or a fast container mirror, and evaluate from there.\n\nIn one sentence: Open-source databases don't lack features—what they need is making the time to a user's first successful run shorter and shorter.",
        },
      ],
    },
  },
  {
    id: "digoal",
    nameZh: "德哥",
    nameEn: "Digoal",
    titleZh:
      "PostgreSQL 中国社区发起人之一 · COSDA 理事 · PostgreSQL ACED · IvorySQL 高级布道者",
    titleEn:
      "PostgreSQL China Co-Founder · COSDA Council Member · PostgreSQL ACED · IvorySQL Senior Evangelist",
    tier: "senior",
    points: 306,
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
    interview: {
      publishedAt: "2026-12-16",
      bioZh:
        "德哥（digoal），PostgreSQL 中国社区发起人之一、数据库开源发展联盟（COSDA）理事成员、PostgreSQL ACED、IvorySQL 专家顾问与高级布道者，同时也是开源项目 Agent 本体（agent-body）创始人、公众号与视频号“digoal德哥”主理人。拥有 40 余项数据库领域专利，长期致力于 PostgreSQL 生态布道、开源产业人才培养及 AI 时代数据库演进研究。2026 年深度参与 HOW 2026、PG 30 周年系列直播、杭州 Meetup 及 IvorySQL 浙江大学校园行等活动，持续分享 PG 18/19 与 AI 时代数据库趋势，并向 IvorySQL 主仓库提交 PR #1490。",
      bioEn:
        "Digoal is a co-founder of the PostgreSQL China Community, Council Member of the China Open Source Database Alliance (COSDA), PostgreSQL ACED, and IvorySQL Advisor & Senior Evangelist. He is also the creator of the open-source Agent Body (agent-body) project and host of the 'digoal' technical channels. Holding over 40 database patents, he has spent nearly two decades advancing PostgreSQL advocacy, open-source talent development, and AI-era database architecture. In 2026, he spoke at HOW 2026, PG 30th-anniversary livestreams, the Hangzhou Meetup, and Zhejiang University's campus tour, and contributed PR #1490 to IvorySQL.",
      quoteZh:
        "以 Oracle 兼容承接存量核心资产，以紧跟 PostgreSQL 主线拥抱 AI 时代增量——守得住底线，也跟得上进化。",
      quoteEn:
        "Carry legacy core assets with Oracle compatibility, and embrace AI-era growth by tracking upstream PostgreSQL—holding the reliability baseline while keeping pace with evolution.",
      introZh:
        "作为深耕 PostgreSQL 生态近二十年的布道者，德哥今年不仅密集参与大会、直播与高校校园行，还亲自向 IvorySQL 主仓库提交了 PR #1490。本期专访，我们邀请他从工程纪律、AI Agent 确定性底座与长期主义的视角，聊聊他眼中的 IvorySQL 与开源数据库演进方向。",
      introEn:
        "With nearly two decades in the PostgreSQL ecosystem, Digoal has been active across conferences, livestreams, and university tours—and submitted PR #1490 to IvorySQL. In this interview, he shares his insights on engineering discipline, deterministic data foundations for AI Agents, and the long-term vitality of IvorySQL.",
      qa: [
        {
          questionZh:
            "最初是在什么契机或业务场景下接触到 IvorySQL 的？当时对它最真实的第一印象是什么（包括最初的疑虑或顾虑）？",
          questionEn:
            "What first brought you to IvorySQL, and what was your honest initial impression—including any early doubts or concerns?",
          answerZh:
            "我对“PostgreSQL 生态做 Oracle 兼容”这条路其实天然有感情。2005 年入行时我是从自学 Oracle 起步的，2008 年在斯凯带队把核心业务从 Oracle 一步步迁到 PostgreSQL，后来在阿里云又长期负责过 RDS PG、PPAS 以及 PolarDB 兼容 Oracle 这类产品和开源生态。所以 2022 年初 IvorySQL 刚宣布开源时，我第一时间就关注到了，一路看着它成长起来。\n\n说实话，第一印象是眼前一亮，但心里也带着老司机的审慎。\n\n亮眼的地方很明确：它直接选择了对商业和生态都很友好的 Apache 2.0 协议，而且架构思路很克制——通过 compatible_db 开关配合独立的 liboracle_parser 和 PL/iSQL 来做双模式兼容，尽量把 Oracle 兼容层和标准 PostgreSQL 内核解耦，而不是一上来就大刀阔斧地魔改。\n\n但当时我心里最大的顾虑也很现实：国内基于 PG 做二次开发、主打 Oracle 兼容的数据库并不少，很多项目早期看起来兼容度很高，但为了赶进度把内核改得面目全非，结果上游 PostgreSQL 每年一个大版本往前冲，往里合工作量就大了，最后很容易变成“技术孤岛”。所以我最初最担心的就一件事——IvorySQL 喊出“紧跟 PG 主线”，到底能不能长期扛得住工程成本？\n\n好在这几年，社区用实际节奏打消了我的疑虑。尤其是前几天刚发布的 IvorySQL 6.0，仅用 15 天就完成了对 PostgreSQL 19 的跟进，这种同步速度，本身就是对当年那个顾虑最有力的回答。",
          answerEn:
            "I have a natural affinity for building Oracle compatibility on top of PostgreSQL. I started my career in 2005 learning Oracle, led a core migration from Oracle to PostgreSQL in 2008, and later worked extensively on RDS PG, PPAS, and PolarDB Oracle-compatible products at Alibaba Cloud. So when IvorySQL was open-sourced in early 2022, I started following it right away.\n\nHonestly, my first impression was excitement paired with veteran caution.\n\nWhat stood out immediately was its business- and ecosystem-friendly Apache 2.0 license and disciplined architecture—using compatible_db together with a decoupled liboracle_parser and PL/iSQL for dual-mode compatibility rather than heavily invasive kernel forks.\n\nMy biggest concern was very practical: many PG-based Oracle-compatible databases start strong but modify the kernel so deeply that rebasing onto PostgreSQL's annual major releases becomes unsustainable, turning them into isolated forks. I wondered whether IvorySQL could truly sustain the engineering cost of tracking upstream PostgreSQL over the long term.\n\nOver the years, the community's execution has answered that question decisively—most recently with IvorySQL 6.0 syncing with PostgreSQL 19 in just 15 days.",
        },
        {
          questionZh:
            "这一年在实测、写文章、做分享或提 PR 的过程中，让你印象最深的一个技术细节、惊喜点，或者踩过的坑是什么？",
          questionEn:
            "Over the past year of testing, writing, speaking, or filing PRs, what technical detail, pleasant surprise, or pitfall left the deepest impression on you?",
          answerZh:
            "今年印象最深的，反而不是什么惊天动地的大特性，而是我亲自提的那个小 PR——#1490（对应 Issue #1482）。\n\n事情本身很简单：raw_parser() 里有一段对 sql_raw_parser == NULL 的判断，报错的 errhint 写着必须加载 liboracle_parser。一开始大家看静态初始化逻辑，觉得这个指针默认就指向 standard_raw_parser，这个分支似乎永远走不到，像是“死代码”，原本的思路是直接删掉这段判断。但在社区讨论里，核心维护者指出这不是死代码，而是一道防御性检查——万一未来扩展或加载路径出异常，这道检查能把问题挡在原地，防止错误扩散；真正有问题的不是判断本身，而是里面那句有误导性的报错提示。于是我们达成共识，保留检查、重写报错文案，最后顺利合入主干。\n\n这件事让我挺有感触的。看一个开源项目的工程底子扎不扎实，别光看发布会的 PPT，就看一个小 PR 里的 Code Review 是不是讲边界、讲防御性编程。这种不图省事、尊重工程纪律的氛围，是一个基础软件项目能走远的关键。\n\n另一个让我惊喜的点，是今年在准备 HOW 2026 分享和整理《PostgreSQL 18/19 新特性深度解读》时，我尝试用 AI 辅助拉取并梳理了 PG 19 过去一年的核心 commit，再逐一人工复核验证。从 PG 18 的异步 I/O 预取、Skip Scan，到 PG 19 的自适应并行 I/O、原生在线表收缩、SQL/PGQ 属性图查询，PG 主线的进化速度非常快；而 IvorySQL 能在 6.0 里这么快把 PG 19 接进来，同时在实时分析（比如结合 DuckDB、Lakehouse 生态）上做探索，说明它底层的解耦和工程化沉淀确实是动了真格的。",
          answerEn:
            "What left the deepest impression this year wasn't a headline feature, but a small PR I submitted myself—PR #1490 (Issue #1482).\n\nIn raw_parser(), there was a check for sql_raw_parser == NULL whose error hint insisted liboracle_parser had to be loaded. Because static initialization points it to standard_raw_parser by default, the initial instinct was to delete the branch as dead code. During code review, core maintainers pointed out it was actually a defensive guard against future extension or loader anomalies—the bug wasn't the check, but the misleading hint. We agreed to keep the guard and fix the hint, and it merged cleanly.\n\nThat experience stayed with me: to judge an open-source project's engineering rigor, don't just look at keynote slides—look at how code reviews treat edge cases and defensive programming. That discipline is what lets infrastructure software go the distance.\n\nAnother highlight was preparing my HOW 2026 talk and PG 18/19 deep-dive article using AI-assisted commit analysis verified manually. Seeing PostgreSQL advance rapidly—from async I/O prefetch and Skip Scan to adaptive parallel I/O and online table compaction—and watching IvorySQL 6.0 adopt PG 19 so quickly while exploring real-time analytics (DuckDB, Lakehouse) proves its architectural decoupling is genuinely solid.",
        },
        {
          questionZh:
            "写深度技术解读、参加多场大会、直播和高校校园行其实非常消耗精力，是什么驱动你一直持续在 PostgreSQL 与 IvorySQL 社区投入？有没有哪次互动或听众反馈让你觉得特别值？",
          questionEn:
            "Writing deep technical analyses and speaking at conferences, livestreams, and universities takes real energy. What keeps you investing in the PostgreSQL and IvorySQL communities, and what moment made it especially worthwhile?",
          answerZh:
            "从 2008 年开始做 PG 布道，到现在快二十年了。如果要说最底层的驱动力，其实就是我一直信奉的一句话：“把 PostgreSQL 的种子播至四海八荒，以技术驱动为社会创造价值。”开源和公益本质上是一辈子的事，一个人写代码、做架构，能覆盖的业务终归有限；但当你把实战经验、踩过的坑和对技术终局的思考沉淀出来，分享给成千上万的开发者，社区里自然会涌现出更强的生命力，这种复利效应远比单打独斗有意思得多。\n\n今年让我觉得“跑这一趟特别值”的瞬间有不少，印象最深的是 11 月初的浙江大学软件学院（宁波校区）校园行，还有几场线上直播和杭州 Meetup 的互动。\n\n以前我们去高校或做技术沙龙，大家问得最多的是“数据库怎么调优”“面试常考哪些点”；但今年在现场，能明显感受到年轻一代开发者的视角变了——很多学生和一线工程师不再把数据库当成一个被动的“黑盒存储”，而是会直接追问内核扩展机制、PG 19 的新架构，甚至结合当下最火的 AI 来探讨“Agent 的长期记忆和并发状态为什么不能只靠文件系统，而需要数据库来兜底”。\n\n看到越来越多年轻人对基础软件真正产生敬畏和兴趣，甚至听完分享就开始翻源码、准备提人生第一个 PR，那一刻就觉得，熬夜整理材料、到处奔波讲课，全都值了。",
          answerEn:
            "I've been advocating for PostgreSQL since 2008—nearly twenty years now. My core belief has always been: 'Sow the seeds of PostgreSQL far and wide, and create value for society through technology.' Open source is a lifelong endeavor. One engineer can only build so many systems alone, but sharing real-world experience and architectural thinking with thousands of developers compounds across the entire community.\n\nThis year, my most rewarding moments came during the early November campus tour at Zhejiang University's School of Software Technology (Ningbo), alongside our livestreams and Hangzhou Meetup.\n\nIn the past, students mostly asked about query tuning or interview questions. This year, young developers asked directly about kernel extension mechanisms, PG 19 architecture, and why AI Agents cannot rely solely on flat files for long-term memory and concurrent state—they need databases as a foundation. Seeing students start reading source code and preparing their very first PR right after a session makes every late night completely worth it.",
        },
        {
          questionZh:
            "如果现在给你一张「最高优先级需求直通票」，你最希望 IvorySQL 下一个大版本优先补齐哪项能力，或者在文档、工具链、社区协作上改进哪一点？",
          questionEn:
            "If you had one top-priority ticket for the next major release of IvorySQL, what capability—or improvement to docs, tooling, or community workflow—would you ask for first?",
          answerZh:
            "如果只有一张“最高优先级直通票”，我不会投给某一个孤立的 Oracle 语法点，我会投给一个更面向未来的方向：率先把 IvorySQL 打造成面向 AI Agent 场景的“开箱即用型确定性数据底座”。\n\n为什么这么说？我自己今年在开源做 Agent 本体（agent-body），在一线实战中感触非常深：现在很多 Agent 框架还在用本地 Markdown 或 JSON 文件来存记忆和状态，单机跑个 Demo 没问题，一旦进入真实生产——多任务并发写会写坏文件、改错了没法像数据库那样行级回滚或闪回、跨机器多 Agent 协作更是无解。其实数据库天生就是为“确定性、并发控制、权限隔离和事务一致性”而生的。\n\n所以，我希望 IvorySQL 下一个大版本在稳步推进 Oracle 兼容的同时，能在两件事上发力：\n1. 能力层面，打通 AI Agent 所需的“多模混合检索 + 轻量治理”开箱体验：把标量 + 向量 + 全文/BM25 + 属性图的混合检索链路，以及面向多 Agent 协作的轻量级分支/沙箱、细粒度权限隔离与全链路审计整合成顺手的标准方案，直接承接企业从“传统核心业务”迈向“AI 原生应用”的新增需求。\n2. 社区协作层面，持续把“新人第一次贡献”的门槛降到最低：仓库里已经很超前地加上了面向 AI 编程助手的贡献规范和完善的开发容器指引，如果能再配合更多中英双语内核模块导读、细粒度的 good first issue 拆解，以及更顺畅的国内外社区同步机制，会有更多高校学生和一线工程师从“用户”真正转化为“共建者”。",
          answerEn:
            "With one top-priority ticket, I wouldn't spend it on an isolated Oracle syntax feature—I would bet on the future: making IvorySQL an out-of-the-box deterministic data foundation for AI Agent workloads.\n\nBuilding my own open-source Agent Body (agent-body) project this year made this painfully clear: many agent frameworks still store memory and state in local Markdown or JSON files. That works for a single-machine demo, but breaks in production under concurrent writes, rollback/flashback needs, and multi-agent coordination. Databases were literally invented for determinism, concurrency control, access isolation, and transactional consistency.\n\nSo alongside steady Oracle compatibility progress, I hope the next major release focuses on two things:\n1. Out-of-the-box multi-model hybrid retrieval (scalar + vector + full-text/BM25 + property graphs) paired with lightweight sandboxing/branching, fine-grained permissions, and full-path auditing for multi-agent systems.\n2. Lowering the barrier to a newcomer's first contribution with more bilingual kernel walkthroughs, well-scoped good first issues, and smooth global-local community sync.",
        },
        {
          questionZh:
            "作为深耕 PostgreSQL 生态多年的布道者，你今年不仅密集参与大会、Meetup 和浙大校园行，还亲自向 IvorySQL 提交了 PR #1490。在 AI 时代，你认为像 IvorySQL 这样「紧跟 PG 主线 + Oracle 兼容」的开源项目，最核心的长期生命力在哪里？",
          questionEn:
            "As a long-time PostgreSQL advocate who also contributed PR #1490 to IvorySQL, where do you see the core long-term vitality of an open-source project combining upstream PostgreSQL tracking with Oracle compatibility in the AI era?",
          answerZh:
            "这个问题如果用“以终为始”的视角来看，其实非常清晰。很多人一提“Oracle 兼容”，就下意识觉得这是存量国产替代的过渡期生意，好像 AI 时代一到，大家就会另起炉灶、不再需要它了。这其实是一个很大的误判。\n\nAI 要真正在金融、政务、电信、能源、制造这些核心行业落地，不可能靠空气和玩具数据，它必须直接接管、激活企业过去二三十年沉淀在核心系统里的高价值数据——而这些最核心的存量资产与业务逻辑，很大一部分依然运行在 Oracle 生态里。\n\n从这个主要矛盾出发，你会发现 IvorySQL 的长期生命力，恰恰来自它把“存量入口”和“增量引擎”这两件事拧在了一起：\n• Oracle 兼容是入口，守住的是企业核心业务的“确定性底线”：它让企业不需要推倒重来，就能以可控的成本和风险，把最值钱的存量数据和核心逻辑平滑承接过来。没有这一步，很多高价值场景根本进不去。\n• 紧跟 PG 主线是引擎，接通的是 AI 时代最具活力的“开源创新总线”：今天全球数据库领域几乎所有前沿创新——向量检索、属性图（SQL/PGQ）、异步与自适应 I/O、实时湖仓分析、AI 记忆与上下文管理——都在 PostgreSQL 生态里第一时间长出来、并经过全球开发者的实战验证。\n\n如果只做 Oracle 兼容并脱离 PG 主线，项目就会被锁死在旧时代，越往后包袱越重；如果只跟 PG 主线而不解决存量兼容，面对企业复杂的历史系统又很难跨过迁移鸿沟。\n\n“Oracle 兼容”决定你能不能进核心场，“紧跟 PG 主线”决定你进场之后能不能持续进化。只要 IvorySQL 始终守住“内核解耦、紧跟上游”这条工程红线，它就既能稳稳接住过去几十年的存量信任资产，又能第一时间享受到全球 PG 社区和 AI 时代的增量红利——这就是它能够穿越周期的最核心生命力。",
          answerEn:
            "Viewed from first principles, the answer is crystal clear. Many people dismiss 'Oracle compatibility' as a temporary legacy-migration story that becomes irrelevant in the AI era. That is a major misconception.\n\nFor AI to truly land in finance, government, telecom, energy, and manufacturing, it cannot run on toy datasets—it must activate decades of high-value enterprise data and business logic, much of which still lives in the Oracle ecosystem.\n\nIvorySQL's long-term vitality comes from uniting the legacy gateway and the growth engine:\n• Oracle compatibility is the gateway that protects enterprise reliability—letting organizations migrate critical assets smoothly with controlled risk instead of rewriting everything from scratch.\n• Tracking upstream PostgreSQL is the engine that plugs directly into the most vibrant open-source innovation bus of the AI era—vector search, property graphs, async/adaptive I/O, real-time lakehouse analytics, and AI memory management.\n\nOracle compatibility determines whether you can enter the core arena; tracking upstream PostgreSQL determines whether you can keep evolving once you're in. As long as IvorySQL holds the engineering line of kernel decoupling and fast upstream sync, it will thrive across technology cycles.",
        },
        {
          questionZh:
            "对于正在观望 Oracle 替代、或者刚从 PostgreSQL 生态看过来想参与社区的新朋友，你会建议他们从哪一步开始？如果用一句话总结你眼中的 IvorySQL（或送给 2026 开源数据库同行的一句话），你会怎么说？",
          questionEn:
            "For engineers evaluating Oracle migration or coming from the PostgreSQL ecosystem who want to join IvorySQL, where should they start? And how would you summarize IvorySQL in one sentence?",
          answerZh:
            "给新朋友的起步建议，我一贯主张“动手跑起来”：\n• 如果你是正在评估 Oracle 替代的技术团队：别光看对比表格，直接用 Docker 拉一个 IvorySQL 镜像，挑你们生产里最典型的几张表、一段复杂的 PL/SQL 存储过程和核心查询，在 Oracle 模式和 PG 模式下真实跑一遍兼容性与性能压测，看看执行计划和迁移改动量。拿真实实操数据做决策，比开十场评审会都管用。\n• 如果你是从 PG 生态关注过来、想参与社区的开发者：不用一上来就给自己太大压力去啃最深层的内核模块。从社区的 good first issue、文档勘误、真实场景 Bug 反馈，或者帮你自己常用的 PG 插件做个适配验证开始，先跑通一次从提 Issue、写代码到参与 Code Review 的完整闭环。只要跨出第一步，你就真正走进开源世界了。\n\n如果用一句话总结我眼中的 IvorySQL：\n“以 Oracle 兼容承接存量核心资产，以紧跟 PostgreSQL 主线拥抱 AI 时代增量——守得住底线，也跟得上进化。”\n\n送给 2026 开源数据库同行的一句话：\n“开源不是一阵风，而是一辈子的事；少一点纸上谈兵，多一点实操与共建，把好技术的种子播下去，时间会给出最好的复利。”",
          answerEn:
            "My advice for newcomers is always: get hands-on right away.\n• If your team is evaluating Oracle migration: don't rely solely on feature matrices. Pull an IvorySQL Docker image, take a few representative tables, a complex PL/SQL stored procedure, and core queries from production, and run real compatibility and performance benchmarks across Oracle and PG modes. Real data beats ten review meetings.\n• If you're a developer from the PostgreSQL ecosystem wanting to contribute: start small with a good first issue, a doc fix, a real-world bug report, or testing your favorite PG extension—experience the full loop from issue to PR to code review.\n\nIvorySQL in one sentence:\n'Carry legacy core assets with Oracle compatibility, and embrace AI-era growth by tracking upstream PostgreSQL—holding the reliability baseline while keeping pace with evolution.'\n\nA note to fellow open-source database builders in 2026:\n'Open source is not a passing trend—it's a lifelong craft. Less armchair debate, more hands-on building and collaboration; plant good technical seeds, and time will deliver the best compound returns.'",
        },
      ],
    },
  },
  {
    id: "yin-haiwen",
    nameZh: "尹海文",
    nameEn: "Yin Haiwen",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 276,
    qualifiedDate: "2026-09-02",
    github: "Haiwen-Yin",
    avatarSrc: "/images/evangelists/avatars/yin-haiwen.jpg",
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
    points: 250,
    qualifiedDate: "2026-07-29",
    github: "liketoochao",
    avatarSrc: "/images/evangelists/avatars/fu-chao.jpg",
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
    avatarSrc: "/images/evangelists/avatars/yang-xiangbo.jpg",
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
    avatarSrc: "/images/evangelists/avatars/wei-bo.jpg",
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
    points: 198,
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
    avatarSrc: "/images/evangelists/avatars/yang-yu.jpg",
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
    avatarSrc: "/images/evangelists/avatars/zhang-chen.png",
    authorAliases: ["张晨", "ZhangChen", "Zhang Chen", "wublabdubdub"],
    eventSlugs: ["event-202611", "event-202604"],
    externalContributions: [],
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
    avatarSrc: "/images/evangelists/avatars/wu-liang.jpg",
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
    id: "shan-jia",
    nameZh: "山佳",
    nameEn: "Shan Jia",
    titleZh: "数据库从业者 · IvorySQL 社区布道者",
    titleEn: "Database Practitioner · IvorySQL Evangelist",
    tier: "community",
    points: 146,
    qualifiedDate: "2026-11-09",
    avatarSrc: "/images/evangelists/avatars/shan-jia.jpg",
    authorAliases: ["山佳", "Shan Jia"],
    eventSlugs: [],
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
    avatarSrc: "/images/evangelists/avatars/liu-huayang.jpg",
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
    id: "ge-yunjie",
    nameZh: "葛云杰",
    nameEn: "Jack Ge (Ge Yunjie)",
    titleZh: "IvorySQL 生态集成与社区布道者",
    titleEn: "IvorySQL Ecosystem & Community Evangelist",
    tier: "community",
    points: 140,
    qualifiedDate: "2026-08-07",
    github: "fiyo",
    avatarSrc: "/images/evangelists/avatars/ge-yunjie.png",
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
    avatarSrc: "/images/evangelists/avatars/liu-zhilong.jpg",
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
    avatarSrc: "/images/evangelists/avatars/lai-zhiming.png",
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
    id: "xu-fugui",
    nameZh: "徐福贵",
    nameEn: "Xu Fugui",
    titleZh: "PostgreSQL PCM · MySQL2PG 作者",
    titleEn: "PostgreSQL PCM · Author of MySQL2PG",
    tier: "community",
    points: 120,
    qualifiedDate: "2026-10-26",
    avatarSrc: "/images/evangelists/avatars/xu-fugui.jpg",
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
    id: "lei-yanliang",
    nameZh: "类延良",
    nameEn: "Yanliang Lei",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 111,
    qualifiedDate: "2026-12-17",
    github: "msdnchina",
    avatarSrc: "/images/contributors/avatars/msdnchina.png",
    authorAliases: ["类延良", "Yanliang Lei", "Lei Yanliang", "msdnchina"],
    eventSlugs: ["event-202604"],
    externalContributions: [
      {
        type: "community",
        titleZh: "提交 JDBC numeric infinity 缺陷与 Oracle EXTRACT 适配建议（Issue #4185 / #4184）",
        titleEn: "Reported JDBC numeric infinity bug & Oracle EXTRACT proposal (Issues #4185, #4184)",
        url: "https://github.com/IvorySQL/IvorySQL/issues/4185",
        date: "2026-12-17",
        platform: "GitHub",
      },
      {
        type: "community",
        titleZh: "持续在社区渠道转载推广 IvorySQL 6.0 发布及多场社区活动",
        titleEn: "Actively promoted IvorySQL 6.0 release and community events",
        url: "https://mp.weixin.qq.com/s/lG6MeuEn9IJDjacokvTOjQ",
        date: "2026-12-04",
        platform: "WeChat",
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
    avatarSrc: "/images/evangelists/avatars/cui-peng.jpg",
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
    points: 110,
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
  {
    id: "peng-chong",
    nameZh: "彭冲",
    nameEn: "Peng Chong (Jerome Peng)",
    titleZh: "IvorySQL 社区布道者",
    titleEn: "IvorySQL Community Evangelist",
    tier: "community",
    points: 108,
    qualifiedDate: "2026-12-16",
    github: "jerome-peng",
    avatarSrc: "/images/contributors/avatars/jerome-peng.png",
    authorAliases: ["彭冲", "Peng Chong", "Jerome Peng", "jerome-peng"],
    eventSlugs: ["event-202604"],
    externalContributions: [
      {
        type: "article",
        titleZh: "PostgreSQL 19 将是一个质量优良的新版本",
        titleEn: "PostgreSQL 19 Will Be a High-Quality Release",
        url: "https://mp.weixin.qq.com/s/iBrmS-D34q3ECTwhIaPQXg",
        date: "2026-11-13",
        platform: "WeChat",
      },
      {
        type: "community",
        titleZh: "向 IvorySQL 提交核心兼容性缺陷 Issue #1357 / #1353",
        titleEn: "Reported IvorySQL compatibility & build bugs (Issues #1357, #1353)",
        url: "https://github.com/IvorySQL/IvorySQL/issues/1357",
        date: "2026-06-17",
        platform: "GitHub",
      },
      {
        type: "article",
        titleZh: "授权官方渠道转载 PostgreSQL 技术分享文章",
        titleEn: "Published PostgreSQL technical article via official WeChat channel",
        url: "https://mp.weixin.qq.com/s/KY9RuISHu0q-RKoxYxIlsA",
        date: "2026-06-06",
        platform: "WeChat",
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

    const interview: EnrichedEvangelistInterview | null = def.interview
      ? {
          publishedAt: def.interview.publishedAt,
          bio: isZh ? def.interview.bioZh : def.interview.bioEn,
          quote: isZh
            ? def.interview.quoteZh || null
            : def.interview.quoteEn || null,
          intro: isZh
            ? def.interview.introZh || null
            : def.interview.introEn || null,
          qa: def.interview.qa.map((item) => ({
            question: isZh ? item.questionZh : item.questionEn,
            answer: isZh ? item.answerZh : item.answerEn,
          })),
        }
      : null;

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
      interview,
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
