"use client";

import { DataTableFacetedFilter } from "@repo/ui";
import type { Column } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { listRolesAction } from "./action";

type RoleOption = { label: string; value: string };

type RoleFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
};

export function RoleFacetedFilter<TData, TValue>({
  column,
}: RoleFacetedFilterProps<TData, TValue>) {
  const [options, setOptions] = useState<RoleOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listRolesAction().then((roles) => {
      setOptions(roles.map((r) => ({ label: r.name, value: r.id })));
      setLoading(false);
    });
  }, []);

  return (
    <DataTableFacetedFilter
      column={column}
      loading={loading}
      multiple
      options={options}
      title="角色"
    />
  );
}
