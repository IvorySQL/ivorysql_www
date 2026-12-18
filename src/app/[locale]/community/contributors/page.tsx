import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ContributorsClient } from "./ContributorsClient";

import {
  contributorRoles,
  contributorYears,
} from "@/lib/contributors";
import { getEnrichedContributors } from "@/lib/contributors-server";
import { buildAlternates } from "@/lib/hreflang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContributorsPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates("/community/contributors", locale),
    openGraph: {
      title: t("heading"),
      description: t("metaDescription"),
      url: "https://www.ivorysql.org/community/contributors",
      images: [{ url: "/og-image.jpg" }],
    },
  };
}

export default async function ContributorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const enrichedContributors = getEnrichedContributors(locale);
  const includedYears = `${contributorYears[contributorYears.length - 1]}-${contributorYears[0]}`;

  return (
    <ContributorsClient
      contributors={enrichedContributors}
      contributorYears={contributorYears}
      contributorRoles={contributorRoles}
      includedYears={includedYears}
    />
  );
}
