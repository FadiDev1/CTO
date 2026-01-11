import { NextRequest, NextResponse } from "next/server";
import { parseAmazonCSV, validateCSV } from "@/lib/csv-parser";
import { MIN_VALID_ORDERS } from "@/utils/constants";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    if (!file.name.endsWith(".csv")) {
      return NextResponse.json(
        { error: "File must be a CSV" },
        { status: 400 }
      );
    }

    const content = await file.text();

    if (!validateCSV(content)) {
      return NextResponse.json(
        {
          error: "Invalid Amazon order history CSV. Please download your order history from Amazon and try again.",
          isValid: false,
        },
        { status: 400 }
      );
    }

    const parseResult = await parseAmazonCSV(content);

    if (parseResult.orders.length < MIN_VALID_ORDERS) {
      return NextResponse.json(
        {
          error: `Not enough valid orders found (minimum ${MIN_VALID_ORDERS} required). Found ${parseResult.orders.length}.`,
          isValid: false,
          parseErrors: parseResult.parseErrors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      orderCount: parseResult.orders.length,
      orders: parseResult.orders,
      parseErrors: parseResult.parseErrors,
    });
  } catch (error) {
    console.error("Error parsing CSV:", error);
    return NextResponse.json(
      { error: "Failed to parse CSV file" },
      { status: 500 }
    );
  }
}
