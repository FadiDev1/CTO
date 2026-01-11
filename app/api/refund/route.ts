import { NextRequest, NextResponse } from "next/server";
import { refundPayment } from "@/lib/stripe";
import { updateReportStatus } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { paymentIntentId, reportId } = await req.json();

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: "Payment intent ID required" },
        { status: 400 }
      );
    }

    const refund = await refundPayment(paymentIntentId);

    if (reportId) {
      await updateReportStatus(reportId, "refunded");
    }

    return NextResponse.json({
      success: true,
      refundId: refund.id,
      amount: refund.amount,
    });
  } catch (error: any) {
    console.error("Error processing refund:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process refund" },
      { status: 500 }
    );
  }
}
