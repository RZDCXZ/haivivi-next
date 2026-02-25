import type { DataTableHeader } from "@repo/next-table";
import { listCampaigns } from "@repo/services/haivivi";
import ExcelJS from "exceljs";
import { NextResponse } from "next/server";

import { gtmTagLabels, typeLabels } from "@/features/campaign";

type ExportRequestBody = {
  header: DataTableHeader[][];
  query?: Record<string, unknown>;
};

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

function transformType(val: unknown): string {
  const s = val as string;
  return typeLabels[s] ?? s;
}

function transformFigurine(
  figurine: { name: string; image?: string | null } | null | undefined
): string {
  return figurine?.name ?? "";
}

function transformQuantity(quantity: number | null | undefined): string {
  if (quantity === null || quantity === undefined) {
    return "";
  }
  return `${quantity}`;
}

function transformGtmTag(val: string | null | undefined): string {
  if (!val) {
    return "";
  }
  return gtmTagLabels[val] ?? val;
}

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
      case "resource":
      case "figurineId": {
        result[col.key ?? "resource"] = transformFigurine(
          row.figurine as { name: string; image?: string | null } | null
        );
        break;
      }
      case "quantity": {
        result[col.key] = transformQuantity(row.quantity as number);
        break;
      }
      case "gtmTag": {
        result[col.key] = transformGtmTag(row.gtmTag as string);
        break;
      }
      default: {
        const val = row[col.key];
        result[col.key] = val !== null && val !== undefined ? val : "";
      }
    }
  }

  return result;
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

    const filter = {
      q: query?.q as string | undefined,
      type: query?.type as string | string[] | undefined,
      gtmTag: query?.gtmTag as string | string[] | undefined,
    };

    const campaigns = await listCampaigns(
      { ...filter, page: 0, size: 10_000 },
      { include: { figurine: true } }
    );

    const dataColumns = extractDataColumns(header);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("促销列表");

    worksheet.columns = dataColumns.map((col) => ({
      key: col.key ?? "",
      width: col.width ? Math.round(col.width / 6) : 20,
    }));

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

    for (const campaign of campaigns) {
      const rowData = transformRow(
        campaign as unknown as Record<string, unknown>,
        dataColumns
      );
      worksheet.addRow(rowData).commit();
    }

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
