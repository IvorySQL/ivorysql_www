import { notFound } from "next/navigation";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { EvangelistDetailClient } from "./EvangelistDetailClient";

import { routing } from "@/i18n/routing";
import {
  EVANGELISTS_2026,
  getEnrichedEvangelists,
} from "@/lib/evangelists";
import { buildAlternates } from "@/lib/hreflang";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    EVANGELISTS_2026.map((item) => ({
      locale,
      id: item.id,
    })),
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

  if (!evangelist) {
    return { title: "Evangelist Not Found" };
  }

  const t = await getTranslations({ locale, namespace: "EvangelistsPage" });
  const tierLabel =
    evangelist.tier === "senior" ? t("tierSenior") : t("tierCommunity");
  const title = `${evangelist.name} · ${tierLabel} | ${t("metaTitle")}`;
  const description = `${evangelist.name} — ${tierLabel} (${evangelist.points} ${t("pointsUnit")}).`;

  return {
    title,
    description,
    alternates: buildAlternates(`/community/evangelists/${evangelist.id}`),
    openGraph: {
      title,
      description,
      url: `https://www.ivorysql.org/community/evangelists/${evangelist.id}`,
      images: [{ url: "/og-image.jpg" }],
    },
  };
}

export default async function EvangelistDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const { evangelists } = getEnrichedEvangelists(locale);
  const index = evangelists.findIndex((e) => e.id === id);

  if (index === -1) {
    notFound();
  }

  return (
    <EvangelistDetailClient evangelist={evangelists[index]} rank={index + 1} />
  );
}
