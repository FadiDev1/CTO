import { NextRequest, NextResponse } from "next/server";
import { analyzeOrders } from "@/lib/analytics";
import { generateRoasts } from "@/lib/openai";
import { saveReport } from "@/lib/db";
import { getSession } from "@/lib/stripe";
import { generateReportId } from "@/utils/helpers";
import type { AmazonOrder } from "@/lib/csv-parser";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { orders, sessionId } = await req.json();

    if (!orders || !Array.isArray(orders) || orders.length === 0) {
      return NextResponse.json(
        { error: "No orders provided" },
        { status: 400 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: "No session ID provided" },
        { status: 400 }
      );
    }

    const session = await getSession(sessionId);
    if (!session || session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "Invalid or unpaid session" },
        { status: 403 }
      );
    }

    const parsedOrders: AmazonOrder[] = orders.map((order: any) => ({
      ...order,
      date: new Date(order.date),
    }));

    const analytics = analyzeOrders(parsedOrders);

    const roastContext = {
      totalSpend: analytics.totalSpend,
      orderCount: analytics.validOrderCount,
      topCategories: analytics.categoryBreakdown
        .slice(0, 3)
        .map((cat) => ({ category: cat.category, count: cat.count })),
      duplicatedItems: analytics.duplicatedItems.slice(0, 3),
      yearRange: analytics.yearRange,
    };

    const roasts = await generateRoasts(roastContext);

    const reportId = generateReportId();
    const reportData = {
      reportId,
      email: session.customer_email || session.customer_details?.email || "unknown@email.com",
      sessionId,
      paymentIntentId: session.payment_intent as string | null,
      analytics,
      roasts,
      createdAt: Date.now(),
      status: "success" as const,
    };

    await saveReport(reportData);

    return NextResponse.json({
      success: true,
      reportId,
    });
  } catch (error) {
    console.error("Error generating report:", error);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}
