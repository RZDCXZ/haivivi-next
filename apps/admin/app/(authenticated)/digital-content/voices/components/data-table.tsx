"use client";

import { DataTable, useDataTableSearch } from "@repo/next-table";
import type { Voice } from "@repo/services/haivivi";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

const defaultColumnVisibility = { otherLanguages: false };

type VoicesDataTableProps = {
  voices: Voice[];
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
    <DataTable<Voice>
      columns={columns}
      data={voices}
      defaultColumnVisibility={defaultColumnVisibility}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
