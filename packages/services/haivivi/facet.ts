/**
 * 通用分面计数 (Faceted Count)
 *
 * 提供通用的分面统计方法，各模块只需提供自己的聚合函数即可复用。
 *
 * 用法:
 * ```ts
 * const facets = await countFacets(filter, ["type", "gtmTag"], groupPromotions);
 * ```
 */

/** 聚合结果单项 */
type AggResultItem<G extends string = string> = {
  [K in G]?: unknown;
} & {
  count: number;
};

/** 聚合 API 函数类型 */
type CountAPI<T extends Record<string, unknown>, G extends string = string> = (
  query: { group: [G] } & T
) => Promise<AggResultItem<G>[]>;

/** 分面结果类型 */
export type Facets<G extends string = string> = {
  [K in G]: Map<unknown, number>;
};

/**
 * 通用 facets 统计方法
 *
 * @param query    筛选条件（不含分页排序）
 * @param columnIds 需要统计的字段名数组
 * @param countApi  模块的聚合函数，接收 { group: [field], ...filter } 返回 [{ [field]: value, count }]
 */
export async function countFacets<
  T extends Record<string, unknown>,
  G extends string = string,
>(query: T, columnIds: G[], countApi: CountAPI<T, G>): Promise<Facets<G>> {
  const facets = {} as Facets<G>;

  await Promise.all(
    columnIds.map(async (column) => {
      // 排除当前分组字段，避免选中某选项后同分面其他选项计数归零
      const { [column]: _omit, ...rest } = query;

      const res = await countApi({
        ...rest,
        group: [column],
      } as { group: [G] } & T);

      const map = new Map<unknown, number>();
      for (const item of res) {
        const key = item[column];
        if (key !== null && key !== undefined) {
          map.set(key, item.count);
        }
      }
      facets[column] = map;
    })
  );

  return facets;
}
