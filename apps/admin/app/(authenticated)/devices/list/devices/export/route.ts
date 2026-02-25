import type { DataTableHeader } from "@repo/next-table";
import {
  type DeviceSaleState,
  type DeviceState,
  type DeviceStockState,
  listDevices,
} from "@repo/services/haivivi";
import ExcelJS from "exceljs";
import { NextResponse } from "next/server";

import {
  abnormalStateLabels,
  saleStateLabels,
  stateLabels,
  stockStateLabels,
} from "@/features/device";
import { formatDateTime } from "@/lib/format-date-time";

type ExportRequestBody = {
  header: DataTableHeader[][];
  query?: Record<string, unknown>;
};

type DeviceRow = Record<string, unknown>;
type VirtualDeviceRow =
  | {
      name?: string;
      child?: { name?: string } | null;
    }
  | null
  | undefined;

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

  if (startDate > endDate) {
    return [endDate, startDate];
  }

  return [startDate, endDate];
}

function mapLabel<T extends Record<string, string>>(
  labels: T,
  value: unknown
): string {
  if (typeof value !== "string" || value.length === 0) {
    return "";
  }
  return value in labels ? labels[value as keyof T] : value;
}

function transformVirtualDevice(virtualDevice: VirtualDeviceRow): string {
  if (!virtualDevice) {
    return "";
  }

  const ipName = virtualDevice.name?.trim();
  const childName = virtualDevice.child?.name?.trim();

  if (childName && ipName) {
    return `${childName}的${ipName}`;
  }
  return ipName ?? childName ?? "";
}

const rowTransformers: Record<string, (row: DeviceRow) => unknown> = {
  guaranteeDays: (row) => {
    const days = row.guaranteeDays;
    return typeof days === "number" && Number.isFinite(days)
      ? `${days} 天`
      : "";
  },
  state: (row) => mapLabel(stateLabels, row.state),
  stockState: (row) => mapLabel(stockStateLabels, row.stockState),
  saleState: (row) => mapLabel(saleStateLabels, row.saleState),
  abnormalState: (row) => mapLabel(abnormalStateLabels, row.abnormalState),
  activeAt: (row) => formatDateTime(row.activeAt as Date | string | null) ?? "",
  lastSeenAt: (row) =>
    formatDateTime(row.lastSeenAt as Date | string | null) ?? "",
  destroyAt: (row) =>
    formatDateTime(row.destroyAt as Date | string | null) ?? "",
  virtualDevice: (row) =>
    transformVirtualDevice(row.virtualDevice as VirtualDeviceRow),
};

function transformCell(row: DeviceRow, key: string): unknown {
  const transformer = rowTransformers[key];
  if (transformer) {
    return transformer(row);
  }

  const value = row[key];
  return value !== null && value !== undefined ? value : "";
}

function transformRow(
  row: DeviceRow,
  dataColumns: DataTableHeader[]
): DeviceRow {
  const result: DeviceRow = {};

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
    sku: typeof query?.sku === "string" ? query.sku : undefined,
    sn: typeof query?.sn === "string" ? query.sn : undefined,
    salesOrderNo:
      typeof query?.salesOrderNo === "string" ? query.salesOrderNo : undefined,
    imei: typeof query?.imei === "string" ? query.imei : undefined,
    state: normalizeStringArray(query?.state) as DeviceState[] | undefined,
    activateCity: normalizeStringArray(query?.activateCity),
    activeAt: normalizeDateRange(query?.activeAt),
    mfr: normalizeStringArray(query?.mfr),
    seller: normalizeStringArray(query?.seller),
    stockState: normalizeStringArray(query?.stockState) as
      | DeviceStockState[]
      | undefined,
    saleState: normalizeStringArray(query?.saleState) as
      | DeviceSaleState[]
      | undefined,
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
  rows: DeviceRow[],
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

    const devices = await listDevices(
      { ...buildFilter(query), page: 0, size: 10_000 },
      { include: { virtualDevice: true } }
    );

    const dataColumns = extractDataColumns(header);
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("设备列表");

    worksheet.columns = dataColumns.map((col) => ({
      key: col.key ?? "",
      width: col.width ? Math.round(col.width / 6) : 20,
    }));

    writeHeaderRows(worksheet, header);
    writeDataRows(worksheet, devices as unknown as DeviceRow[], dataColumns);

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
