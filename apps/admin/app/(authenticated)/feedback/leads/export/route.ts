import { ymd, ymdhms } from "@repo/lib/lang";
import { listLeads } from "@repo/services/haivivi";
import type { DataTableHeader } from "@repo/ui/components/data-table";
import ExcelJS from "exceljs";
import { NextResponse } from "next/server";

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
 * 转换行数据（格式化 createdAt 为日期时间字符串）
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
      case "createdAt": {
        const val = row.createdAt;
        result[col.key] = val ? ymdhms(new Date(val as string)) : "";
        break;
      }
      default: {
        result[col.key] = row[col.key] ?? "";
      }
    }
  }

  return result;
}

/**
 * 解析 createdAt 参数（支持数组和逗号分隔字符串）
 */
function parseCreatedAt(
  raw: [string, string] | string | undefined
): [string, string] | undefined {
  if (Array.isArray(raw)) {
    return raw as [string, string];
  }
  if (typeof raw === "string") {
    return raw.split(",").filter(Boolean) as [string, string];
  }
  return;
}

/**
 * 向 worksheet 写入表头行
 */
function writeHeaderRows(
  worksheet: ExcelJS.Worksheet,
  header: DataTableHeader[][]
) {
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
    const createdAt = parseCreatedAt(
      query?.createdAt as [string, string] | string | undefined
    );

    const filter = {
      q: query?.q as string | undefined,
      createdAt,
    };

    const leads = await listLeads({
      ...filter,
      page: 0,
      size: 10_000,
    });

    // 提取数据列
    const dataColumns = extractDataColumns(header);

    // 生成 Excel
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("订阅邮箱列表");

    // 设置列宽
    worksheet.columns = dataColumns.map((col) => ({
      key: col.key ?? "",
      width: col.width ? Math.round(col.width / 6) : 20,
    }));

    // 添加表头行
    writeHeaderRows(worksheet, header);

    // 添加数据行
    for (const lead of leads) {
      const rowData = transformRow(
        lead as unknown as Record<string, unknown>,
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
        "Content-Disposition": `attachment; filename="${encodeURIComponent(`订阅邮箱${ymd(new Date())}`)}.xlsx"`,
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
