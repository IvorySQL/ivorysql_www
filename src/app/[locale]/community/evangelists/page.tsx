import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { EvangelistsClient } from "./EvangelistsClient";

import {
  EVANGELIST_PROGRAM_STATS,
  getEnrichedEvangelists,
} from "@/lib/evangelists";
import { buildAlternates } from "@/lib/hreflang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "EvangelistsPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates("/community/evangelists"),
    openGraph: {
      title: t("heading"),
      description: t("metaDescription"),
      url: "https://www.ivorysql.org/community/evangelists",
      images: [{ url: "/og-image.jpg" }],
    },
  };
}

export default async function EvangelistsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { evangelists, summary } = getEnrichedEvangelists(locale);

  return (
    <EvangelistsClient
      evangelists={evangelists}
      summary={summary}
      programNewsPath={EVANGELIST_PROGRAM_STATS.programNewsPath}
      applyUrl={EVANGELIST_PROGRAM_STATS.applyUrl}
    />
  );
}
