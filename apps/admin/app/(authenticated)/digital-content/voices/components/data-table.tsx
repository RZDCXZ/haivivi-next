"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";

import { searchSchema } from "../schema";
import type { VoiceListItem } from "../types";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = { otherLanguages: false };

type VoicesDataTableProps = {
  voices: VoiceListItem[];
  total: number;
  facets: {
    published: Record<string, number>;
    character: Record<string, number>;
  };
};

export function VoicesDataTable({
  facets,
  voices,
  total,
}: VoicesDataTableProps) {
  const facetsMap = {
    published: new Map<boolean, number>(
      Object.entries(facets.published).map(([k, v]) => [k === "true", v])
    ),
    characterId: new Map<string, number>(
      Object.entries(facets.character).map(([k, v]) => [k, v])
    ),
  };

  const tableSearch = useDataTableSearch({
    facets: facetsMap,
    schema: searchSchema,
  });

  return (
    <DataTable<VoiceListItem>
      columns={columns}
      data={voices}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
