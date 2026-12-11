import { notFound } from "next/navigation";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ContributorDetailClient } from "./ContributorDetailClient";

import { routing } from "@/i18n/routing";
import {
  contributors,
  formatSerial,
} from "@/lib/contributors";
import { getEnrichedContributorBySlug } from "@/lib/contributors-server";
import { buildAlternates } from "@/lib/hreflang";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    contributors.map((contributor) => ({
      locale,
      slug: contributor.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const contributor = getEnrichedContributorBySlug(locale, slug);
  if (!contributor) {
    return { title: "Contributor Not Found" };
  }

  const t = await getTranslations({ locale, namespace: "ContributorsPage" });
  const serial = formatSerial(contributor.serial);
  const title = `${contributor.name} · No. ${serial} | ${t("metaTitle")}`;
  const description = t("detailMetaDescription", {
    name: contributor.name,
    serial,
    since: contributor.since,
  });

  return {
    title,
    description,
    alternates: buildAlternates(`/community/contributors/${contributor.slug}`),
    openGraph: {
      title,
      description,
      url: `https://www.ivorysql.org/community/contributors/${contributor.slug}`,
      images: [{ url: "/og-image.jpg" }],
    },
  };
}

export default async function ContributorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const contributor = getEnrichedContributorBySlug(locale, slug);

  if (!contributor) {
    notFound();
  }

  return <ContributorDetailClient contributor={contributor} />;
}
