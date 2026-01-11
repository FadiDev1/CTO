import { kv } from "@vercel/kv";
import type { AnalyticsReport } from "./analytics";
import { REPORT_CACHE_TTL } from "@/utils/constants";

export interface ReportData {
  reportId: string;
  email: string;
  sessionId: string;
  paymentIntentId: string | null;
  analytics: AnalyticsReport;
  roasts: string[];
  createdAt: number;
  status: "success" | "refunded" | "failed";
}

export async function saveReport(data: ReportData): Promise<void> {
  try {
    await kv.set(`report:${data.reportId}`, JSON.stringify(data), {
      ex: REPORT_CACHE_TTL,
    });
    await kv.set(`session:${data.sessionId}`, data.reportId, {
      ex: REPORT_CACHE_TTL,
    });
  } catch (error) {
    console.error("Error saving report to KV:", error);
    throw error;
  }
}

export async function getReport(reportId: string): Promise<ReportData | null> {
  try {
    const data = await kv.get<string>(`report:${reportId}`);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error getting report from KV:", error);
    return null;
  }
}

export async function getReportBySession(
  sessionId: string
): Promise<ReportData | null> {
  try {
    const reportId = await kv.get<string>(`session:${sessionId}`);
    if (!reportId) return null;
    return await getReport(reportId);
  } catch (error) {
    console.error("Error getting report by session from KV:", error);
    return null;
  }
}

export async function updateReportStatus(
  reportId: string,
  status: "success" | "refunded" | "failed"
): Promise<void> {
  try {
    const data = await getReport(reportId);
    if (data) {
      data.status = status;
      await kv.set(`report:${reportId}`, JSON.stringify(data), {
        ex: REPORT_CACHE_TTL,
      });
    }
  } catch (error) {
    console.error("Error updating report status:", error);
  }
}

export async function getAllReports(): Promise<ReportData[]> {
  try {
    const keys = await kv.keys("report:*");
    const reports: ReportData[] = [];

    for (const key of keys) {
      const data = await kv.get<string>(key);
      if (data) {
        reports.push(JSON.parse(data));
      }
    }

    return reports.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error("Error getting all reports:", error);
    return [];
  }
}
