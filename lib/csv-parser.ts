import Papa from "papaparse";
import { parse, isValid } from "date-fns";

export interface AmazonOrder {
  date: Date;
  title: string;
  price: number;
  category: string;
  isReturn: boolean;
  rawData: Record<string, string>;
}

export interface ParseResult {
  orders: AmazonOrder[];
  parseErrors: string[];
  totalParsed: number;
}

const DATE_COLUMN_VARIATIONS = [
  "Order Date",
  "order date",
  "ORDER DATE",
  "Date",
  "date",
  "Purchase Date",
  "purchase date",
];

const TITLE_COLUMN_VARIATIONS = [
  "Title",
  "title",
  "Product Name",
  "product name",
  "Item",
  "item",
  "Product Title",
  "product title",
];

const PRICE_COLUMN_VARIATIONS = [
  "Item Total",
  "item total",
  "Purchase Price Per Unit",
  "purchase price per unit",
  "Price",
  "price",
  "Total",
  "total",
  "Item Subtotal",
  "item subtotal",
];

const CATEGORY_COLUMN_VARIATIONS = [
  "Category",
  "category",
  "Product Category",
  "product category",
];

function findColumn(
  headers: string[],
  variations: string[]
): string | undefined {
  return headers.find((header) =>
    variations.some(
      (v) => header.toLowerCase().trim() === v.toLowerCase().trim()
    )
  );
}

function parsePrice(priceString: string): number {
  if (!priceString) return 0;
  const cleaned = priceString
    .replace(/[$,]/g, "")
    .replace(/[^\d.-]/g, "")
    .trim();
  const price = parseFloat(cleaned);
  return isNaN(price) ? 0 : Math.abs(price);
}

function parseDate(dateString: string): Date | null {
  if (!dateString) return null;

  const formats = [
    "MM/dd/yyyy",
    "MM/dd/yy",
    "yyyy-MM-dd",
    "M/d/yyyy",
    "M/d/yy",
    "MMM d, yyyy",
    "MMMM d, yyyy",
  ];

  for (const format of formats) {
    try {
      const parsed = parse(dateString.trim(), format, new Date());
      if (isValid(parsed)) {
        return parsed;
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function parseAmazonCSV(
  fileContent: string
): Promise<ParseResult> {
  return new Promise((resolve) => {
    const errors: string[] = [];
    const orders: AmazonOrder[] = [];
    let totalParsed = 0;

    Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (!results.data || results.data.length === 0) {
          errors.push("CSV file is empty or invalid");
          resolve({ orders: [], parseErrors: errors, totalParsed: 0 });
          return;
        }

        const headers = Object.keys(results.data[0] as Record<string, string>);
        const dateColumn = findColumn(headers, DATE_COLUMN_VARIATIONS);
        const titleColumn = findColumn(headers, TITLE_COLUMN_VARIATIONS);
        const priceColumn = findColumn(headers, PRICE_COLUMN_VARIATIONS);
        const categoryColumn = findColumn(headers, CATEGORY_COLUMN_VARIATIONS);

        if (!dateColumn || !titleColumn || !priceColumn) {
          errors.push(
            "CSV is missing required columns (Date, Title, Price). This doesn't appear to be an Amazon order history CSV."
          );
          resolve({ orders: [], parseErrors: errors, totalParsed: 0 });
          return;
        }

        for (const row of results.data) {
          totalParsed++;
          const rowData = row as Record<string, string>;

          const dateStr = rowData[dateColumn];
          const title = rowData[titleColumn];
          const priceStr = rowData[priceColumn];
          const category = categoryColumn
            ? rowData[categoryColumn]
            : "Uncategorized";

          if (!dateStr || !title) {
            continue;
          }

          const date = parseDate(dateStr);
          if (!date) {
            continue;
          }

          const price = parsePrice(priceStr);
          if (price === 0) {
            continue;
          }

          const isReturn = title.toLowerCase().includes("refund") || price < 0;

          orders.push({
            date,
            title: title.trim(),
            price,
            category: category?.trim() || "Uncategorized",
            isReturn,
            rawData: rowData,
          });
        }

        if (orders.length === 0 && totalParsed > 0) {
          errors.push(
            "No valid orders found. Please ensure this is an Amazon order history CSV."
          );
        }

        resolve({ orders, parseErrors: errors, totalParsed });
      },
      error: (error: any) => {
        errors.push(`CSV parsing error: ${error.message}`);
        resolve({ orders: [], parseErrors: errors, totalParsed: 0 });
      },
    });
  });
}

export function validateCSV(content: string): boolean {
  const lines = content.split("\n").filter((line) => line.trim().length > 0);
  if (lines.length < 2) return false;

  const headerLine = lines[0].toLowerCase();
  const hasDateColumn = DATE_COLUMN_VARIATIONS.some((v) =>
    headerLine.includes(v.toLowerCase())
  );
  const hasTitleColumn = TITLE_COLUMN_VARIATIONS.some((v) =>
    headerLine.includes(v.toLowerCase())
  );
  const hasPriceColumn = PRICE_COLUMN_VARIATIONS.some((v) =>
    headerLine.includes(v.toLowerCase())
  );

  return hasDateColumn && hasTitleColumn && hasPriceColumn;
}
