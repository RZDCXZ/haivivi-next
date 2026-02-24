import { ymd } from "@repo/lib/lang";
import { listDeviceGiftCards } from "@repo/services/haivivi";
import type { DataTableHeader } from "@repo/ui/components/data-table";
import ExcelJS from "exceljs";
import { NextResponse } from "next/server";

import { formatDateTime } from "@/lib/format-date-time";

type ExportRequestBody = {
  header: DataTableHeader[][];
  query?: Record<string, unknown>;
};

type RowData = Record<string, unknown>;

function extractDataColumns(headers: DataTableHeader[][]): DataTableHeader[] {
  const lastLayer = headers.at(-1);
  if (!lastLayer) {
    return [];
  }
  return lastLayer.filter((col) => !col.isPlaceholder && col.key);
}

function normalizeStringArray(value: unknown): string[] | undefined {
  if (Array.isArray(value)) {
    const result = value
      .filter((v): v is string => typeof v === "string" && v.length > 0)
      .map((v) => v.trim())
      .filter(Boolean);
    return result.length > 0 ? result : undefined;
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }

  return;
}

function normalizeDateRange(value: unknown): [Date, Date] | undefined {
  let values: unknown[] | undefined;

  if (typeof value === "string") {
    values = value.split(",").filter(Boolean);
  } else if (Array.isArray(value)) {
    values = value;
  }

  if (!values || values.length !== 2) {
    return;
  }

  const [start, end] = values;
  const startDate = start instanceof Date ? start : new Date(String(start));
  const endDate = end instanceof Date ? end : new Date(String(end));

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return;
  }

  return startDate <= endDate ? [startDate, endDate] : [endDate, startDate];
}

function transformCell(row: RowData, key: string): unknown {
  switch (key) {
    case "campaignId":
      return (row.campaign as { name?: string } | undefined)?.name ?? "";
    case "user":
      return (row.user as { name?: string } | undefined)?.name ?? "";
    case "expireAt":
      return formatDateTime(row.expireAt as Date | string | null, ymd) ?? "";
    case "useAt":
    case "createdAt":
      return formatDateTime(row[key] as Date | string | null) ?? "";
    default: {
      const value = row[key];
      return value !== null && value !== undefined ? value : "";
    }
  }
}

function transformRow(row: RowData, dataColumns: DataTableHeader[]): RowData {
  const result: RowData = {};

  for (const col of dataColumns) {
    if (!col.key) {
      continue;
    }
    result[col.key] = transformCell(row, col.key);
  }

  return result;
}

function buildFilter(query?: Record<string, unknown>) {
  return {
    q: typeof query?.q === "string" ? query.q : undefined,
    campaignId: normalizeStringArray(query?.campaignId),
    remark: typeof query?.remark === "string" ? query.remark : undefined,
    sn: typeof query?.sn === "string" ? query.sn : undefined,
    mfr: normalizeStringArray(query?.mfr),
    seller: normalizeStringArray(query?.seller),
    expireAt: normalizeDateRange(query?.expireAt),
    createdAt: normalizeDateRange(query?.createdAt),
  };
}

function writeHeaderRows(
  worksheet: ExcelJS.Worksheet,
  headers: DataTableHeader[][]
) {
  for (const [rowIndex, headerRow] of headers.entries()) {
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

function writeDataRows(
  worksheet: ExcelJS.Worksheet,
  rows: RowData[],
  dataColumns: DataTableHeader[]
) {
  for (const row of rows) {
    worksheet.addRow(transformRow(row, dataColumns)).commit();
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ExportRequestBody;
    const { header, query } = body;

    if (!(header && Array.isArray(header))) {
      return NextResponse.json(
        { error: "Missing or invalid header" },
        { status: 400 }
      );
    }

    const deviceGiftCards = await listDeviceGiftCards({
      ...buildFilter(query),
      page: 0,
      size: 10_000,
    });

    const dataColumns = extractDataColumns(header);
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("设备礼品卡列表");

    worksheet.columns = dataColumns.map((col) => ({
      key: col.key ?? "",
      width: col.width ? Math.round(col.width / 6) : 20,
    }));

    writeHeaderRows(worksheet, header);
    writeDataRows(
      worksheet,
      deviceGiftCards as unknown as RowData[],
      dataColumns
    );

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
