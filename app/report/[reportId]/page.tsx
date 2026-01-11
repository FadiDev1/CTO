import { notFound } from "next/navigation";
import { getReport } from "@/lib/db";
import ReportDisplay from "@/components/ReportDisplay";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  const { reportId } = await params;
  const report = await getReport(reportId);

  if (!report) {
    notFound();
  }

  return <ReportDisplay report={report} />;
}
