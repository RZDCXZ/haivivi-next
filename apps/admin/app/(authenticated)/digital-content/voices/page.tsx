import {
  countVoices,
  getVoiceFacets,
  listVoices,
} from "@repo/services/haivivi";

import { PageHeader } from "@/components/page-header";
import { VoicesDataTable } from "./components/data-table";
import { searchSchema } from "./schema";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const listOptions = {
  include: { character: true, ttsModel: true },
} as const;

export default async function VoicesPage({ searchParams }: PageProps) {
  const { page, size, q, published, characterId } = searchSchema.parse(
    await searchParams
  );

  const filter = { q, published, characterId };
  const [voices, total, facets] = await Promise.all([
    listVoices({ page, size, ...filter }, listOptions),
    countVoices(filter),
    getVoiceFacets(filter, { characterFilter: { q, published } }),
  ]);

  const facetsData = {
    published: Object.fromEntries(facets.published),
    character: Object.fromEntries(facets.character),
  };

  return (
    <>
      <PageHeader title="声音" />
      <VoicesDataTable facets={facetsData} total={total} voices={voices} />
    </>
  );
}
