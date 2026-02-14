import { countWishlists, listWishlists } from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { WishlistDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function WishlistPage({ searchParams }: PageProps) {
  const { page, size, search, createdAt } = searchSchema.parse(
    await searchParams
  );

  const [wishlists, total] = await Promise.all([
    listWishlists({
      page,
      size,
      search,
      createdAt: createdAt as [string, string] | undefined,
    }),
    countWishlists({
      search,
      createdAt: createdAt as [string, string] | undefined,
    }),
  ]);

  return (
    <>
      <PageHeader title="心愿单" />
      <WishlistDataTable total={total} wishlists={wishlists} />
    </>
  );
}
