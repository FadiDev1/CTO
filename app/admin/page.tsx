"use client";

import { useEffect, useState } from "react";
import { formatCurrency } from "@/utils/helpers";
import type { ReportData } from "@/lib/db";
import { DollarSign, TrendingUp, RefreshCw } from "lucide-react";

export default function AdminPage() {
  const [reports, setReports] = useState<ReportData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setIsLoading(true);
    setIsLoading(false);
  };

  const handleRefund = async (paymentIntentId: string, reportId: string) => {
    if (!confirm("Are you sure you want to refund this payment?")) return;

    try {
      const response = await fetch("/api/refund", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentIntentId,
          reportId,
        }),
      });

      if (response.ok) {
        alert("Refund processed successfully");
        fetchReports();
      } else {
        const data = await response.json();
        alert(data.error || "Failed to process refund");
      }
    } catch (error) {
      console.error("Refund error:", error);
      alert("Failed to process refund");
    }
  };

  const totalRevenue = reports
    .filter((r) => r.status === "success")
    .reduce((sum, r) => sum + r.analytics.totalSpend, 0);

  const refundCount = reports.filter((r) => r.status === "refunded").length;
  const successCount = reports.filter((r) => r.status === "success").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          <button
            onClick={fetchReports}
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h3 className="text-white font-semibold">Successful Reports</h3>
            </div>
            <p className="text-4xl font-bold text-white">{successCount}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-6 h-6 text-yellow-400" />
              <h3 className="text-white font-semibold">Refunds</h3>
            </div>
            <p className="text-4xl font-bold text-white">{refundCount}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-6 h-6 text-purple-400" />
              <h3 className="text-white font-semibold">Revenue</h3>
            </div>
            <p className="text-4xl font-bold text-white">
              {formatCurrency(successCount * 9)}
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6">All Reports</h2>
          {isLoading ? (
            <p className="text-gray-400 text-center py-8">Loading...</p>
          ) : reports.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              No reports yet. This is a demo admin page.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left text-white font-semibold py-3 px-4">
                      Date
                    </th>
                    <th className="text-left text-white font-semibold py-3 px-4">
                      Email
                    </th>
                    <th className="text-left text-white font-semibold py-3 px-4">
                      Total Spend
                    </th>
                    <th className="text-left text-white font-semibold py-3 px-4">
                      Status
                    </th>
                    <th className="text-left text-white font-semibold py-3 px-4">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report) => (
                    <tr
                      key={report.reportId}
                      className="border-b border-gray-800 hover:bg-white/5"
                    >
                      <td className="py-3 px-4 text-gray-300">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-gray-300">
                        {report.email}
                      </td>
                      <td className="py-3 px-4 text-gray-300">
                        {formatCurrency(report.analytics.totalSpend)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            report.status === "success"
                              ? "bg-green-500/20 text-green-400"
                              : report.status === "refunded"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {report.status === "success" &&
                          report.paymentIntentId && (
                            <button
                              onClick={() =>
                                handleRefund(
                                  report.paymentIntentId!,
                                  report.reportId
                                )
                              }
                              className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
                            >
                              Refund
                            </button>
                          )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <a href="/" className="text-purple-400 hover:text-purple-300 underline">
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
