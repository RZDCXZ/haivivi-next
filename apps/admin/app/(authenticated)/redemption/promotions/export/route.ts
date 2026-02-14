import { listPromotions } from "@repo/services/haivivi";
import type { DataTableHeader } from "@repo/ui/components/data-table";
import ExcelJS from "exceljs";
import { NextResponse } from "next/server";

import { gtmTagLabels, typeLabels } from "@/features/promotion";

type ExportRequestBody = {
  header: DataTableHeader[][];
  query?: Record<string, unknown>;
};

/**
 * 从表头配置中提取数据列（取最后一层的非占位符列）
 */
function extractDataColumns(headers: DataTableHeader[][]): DataTableHeader[] {
  if (headers.length === 0) {
    return [];
  }
  const lastLayer = headers.at(-1);
  if (!lastLayer) {
    return [];
  }
  return lastLayer.filter((col) => !col.isPlaceholder && col.key);
}

/**
 * 转换类型字段
 */
function transformType(val: unknown): string {
  const s = val as string;
  return typeLabels[s] ?? s;
}

/**
 * 转换资源字段（figurine）
 */
function transformFigurine(
  figurine: { name: string; image?: string | null } | null | undefined
): string {
  return figurine?.name ?? "";
}

/**
 * 转换数量字段
 */
function transformQuantity(quantity: number | null | undefined): string {
  if (quantity === null || quantity === undefined) {
    return "";
  }
  return `${quantity}`;
}

/**
 * 转换 GTM 标签字段
 */
function transformGtmTag(val: string | null | undefined): string {
  if (!val) {
    return "";
  }
  return gtmTagLabels[val] ?? val;
}

/**
 * 将促销数据行转换为导出行（码值→中文标签，flatten figurine）
 */
function transformRow(
  row: Record<string, unknown>,
  dataColumns: DataTableHeader[]
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const col of dataColumns) {
    if (!col.key) {
      continue;
    }

    switch (col.key) {
      case "type": {
        result[col.key] = transformType(row.type);
        break;
      }
      case "figurineId": {
        result[col.key] = transformFigurine(
          row.figurine as
            | { name: string; image?: string | null }
            | null
            | undefined
        );
        break;
      }
      case "quantity": {
        result[col.key] = transformQuantity(
          row.quantity as number | null | undefined
        );
        break;
      }
      case "gtmTag": {
        result[col.key] = transformGtmTag(
          row.gtmTag as string | null | undefined
        );
        break;
      }
      default: {
        result[col.key] = row[col.key] ?? "";
      }
    }
  }

  return result;
}

export async function POST(request: Request) {
  try {
    const body: ExportRequestBody = await request.json();
    const { header, query } = body;

    if (!header || header.length === 0) {
      return NextResponse.json(
        { error: "Bad Request: header configuration is required" },
        { status: 400 }
      );
    }

    // 获取全量匹配数据
    const filter = {
      q: query?.q as string | undefined,
      type: query?.type as string | string[] | undefined,
      gtmTag: query?.gtmTag as string | string[] | undefined,
    };

    const promotions = await listPromotions({
      ...filter,
      page: 0,
      size: 10_000,
    });

    // 提取数据列
    const dataColumns = extractDataColumns(header);

    // 生成 Excel
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("促销列表");

    // 设置列宽
    worksheet.columns = dataColumns.map((col) => ({
      key: col.key ?? "",
      width: col.width ? Math.round(col.width / 6) : 20,
    }));

    // 添加表头行
    for (const [rowIndex, headerRow] of header.entries()) {
      const row = worksheet.getRow(rowIndex + 1);
      let colIndex = 1;

      for (const col of headerRow) {
        if (col.isPlaceholder) {
          colIndex += 1;
          continue;
        }

        const cell = row.getCell(colIndex);
        cell.value = col.title || "";
        cell.font = { bold: true };

        const colSpan = col.colSpan || 1;
        if (colSpan > 1) {
          worksheet.mergeCells(
            rowIndex + 1,
            colIndex,
            rowIndex + 1,
            colIndex + colSpan - 1
          );
        }

        colIndex += colSpan;
      }

      row.commit();
    }

    // 添加数据行
    for (const promotion of promotions) {
      const rowData = transformRow(
        promotion as unknown as Record<string, unknown>,
        dataColumns
      );
      worksheet.addRow(rowData).commit();
    }

    // 生成 buffer
    const buffer = await workbook.xlsx.writeBuffer();

    return new Response(buffer as ArrayBuffer, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="export.xlsx"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
