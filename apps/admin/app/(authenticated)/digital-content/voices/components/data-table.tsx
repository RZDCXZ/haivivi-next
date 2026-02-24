"use client";

import type { Voice } from "@repo/services/haivivi";
import { DataTable, useDataTableSearch } from "@repo/ui/components/data-table";

import { searchSchema } from "../schema";
import { columns } from "./data-table-columns";
import { DataTableToolbar } from "./data-table-toolbar";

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
      defaultColumnVisibility={{
        otherLanguages: false,
      }}
      rowCount={total}
      toolbarComponent={DataTableToolbar}
      {...tableSearch}
    />
  );
}
