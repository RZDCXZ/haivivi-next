"use client";

import {
  DataTableToolbar as BaseDataTableToolbar,
  setTableFilters,
} from "@repo/next-table";
import { Switch, Tooltip, TooltipContent, TooltipTrigger } from "@repo/ui";
import type { Table } from "@tanstack/react-table";

import { CharacterFacetedFilter } from "@/features/character";
import { searchSchema } from "../schema";
import type { FigurineListItem } from "../types";

// const fieldMap: Record<string, string> = {
//   q: "名称",
//   characterId: "角色",
// };

// const excludedColumns = ["q", "isBuiltin"];

// /** 更多筛选抽屉内的表单项，通过 context 取 table 计算 faceted 计数 */
// function MoreFilterFields() {
//   const table = useMoreFilterTableContext<Figurine>();
//   const characterCounts = useMemo(() => {
//     if (!table) {
//       return;
//     }
//     const column = table.getColumn("characterId");
//     const faceted = column?.getFacetedUniqueValues?.();
//     if (!faceted) {
//       return;
//     }
//     const map =
//       typeof faceted === "function"
//         ? (faceted as () => Map<unknown, number>)()
//         : faceted;
//     return map && typeof (map as Map<string, number>).get === "function"
//       ? (map as Map<string, number>)
//       : undefined;
//   }, [table]);

//   return (
//     <>
//       <FormControl label="名称" name="q">
//         <Input clearable placeholder="请输入名称" />
//       </FormControl>
//       <FormControl label="角色" name="characterId">
//         <CharacterSelect counts={characterCounts} multiple />
//       </FormControl>
//     </>
//   );
// }

type ToolbarProps = {
  table: Table<FigurineListItem>;
};

export function Toolbar({ table }: ToolbarProps) {
  const handleBuiltinToggle = (checked: boolean) => {
    setTableFilters(table, { isBuiltin: checked ? true : undefined });
  };

  const filters = table.getState().columnFilters;
  const isBuiltin = filters.find((f) => f.id === "isBuiltin")?.value === true;

  return (
    <BaseDataTableToolbar
      inlineFilters={
        <CharacterFacetedFilter column={table.getColumn("characterId")} />
      }
      // moreFilterSlot={
      //   <DataTableMoreFilterSheet
      //     excludes={excludedColumns}
      //     fieldMap={fieldMap}
      //     filterSchema={moreFilterSchema}
      //     formId="figurines-filter"
      //     table={table}
      //   >
      //     {({ formValues, handleSubmit }) => (
      //       <Form
      //         className="px-4"
      //         id="figurines-filter"
      //         onSubmit={handleSubmit}
      //         schema={moreFilterSchema}
      //         value={formValues}
      //       >
      //         <MoreFilterFields />
      //       </Form>
      //     )}
      //   </DataTableMoreFilterSheet>
      // }
      resetExcludes={["isBuiltin"]}
      rightSlot={
        <Tooltip delayDuration={1500}>
          <TooltipTrigger asChild>
            <div className="flex items-center px-2">
              <Switch
                checked={isBuiltin === true}
                onCheckedChange={handleBuiltinToggle}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent>仅展示内置小塑像</TooltipContent>
        </Tooltip>
      }
      searchPlaceholder="请输入名称"
      searchSchema={searchSchema}
      table={table}
    />
  );
}
