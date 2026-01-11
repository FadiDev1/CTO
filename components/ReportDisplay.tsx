"use client";

import { formatCurrency, getShockingComparison } from "@/utils/helpers";
import Charts from "./Charts";
import ShareButton from "./ShareButton";
import type { ReportData } from "@/lib/db";
import { Sparkles, TrendingUp, Package, ShoppingCart } from "lucide-react";

interface ReportDisplayProps {
  report: ReportData;
}

export default function ReportDisplay({ report }: ReportDisplayProps) {
  const { analytics, roasts, reportId } = report;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Your Amazon Regret Report 💀
          </h1>
          <p className="text-xl text-gray-300">
            {analytics.yearRange} • {analytics.validOrderCount} orders
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-white" />
              <h3 className="text-white font-semibold">Total Spent</h3>
            </div>
            <p className="text-4xl font-bold text-white">
              {formatCurrency(analytics.totalSpend)}
            </p>
            <p className="text-purple-100 text-sm mt-2">
              {getShockingComparison(analytics.totalSpend)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-6 h-6 text-white" />
              <h3 className="text-white font-semibold">Total Orders</h3>
            </div>
            <p className="text-4xl font-bold text-white">
              {analytics.validOrderCount}
            </p>
            <p className="text-pink-100 text-sm mt-2">
              That's a lot of deliveries
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart className="w-6 h-6 text-white" />
              <h3 className="text-white font-semibold">Average Order</h3>
            </div>
            <p className="text-4xl font-bold text-white">
              {formatCurrency(analytics.averageOrderValue)}
            </p>
            <p className="text-blue-100 text-sm mt-2">Per order</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-white" />
              <h3 className="text-white font-semibold">Highest Purchase</h3>
            </div>
            <p className="text-4xl font-bold text-white">
              {analytics.highestSinglePurchase
                ? formatCurrency(analytics.highestSinglePurchase.price)
                : "$0"}
            </p>
            <p className="text-orange-100 text-sm mt-2 truncate">
              {analytics.highestSinglePurchase?.title || "N/A"}
            </p>
          </div>
        </div>

        {roasts.length > 0 && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              AI-Generated Roasts 🔥
            </h2>
            <div className="space-y-4">
              {roasts.map((roast, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-4 border-2 border-purple-400/30"
                >
                  <p className="text-xl text-white">{roast}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <Charts
          spendingByYear={analytics.spendingByYear}
          spendingByMonth={analytics.spendingByMonth}
          categoryBreakdown={analytics.categoryBreakdown}
        />

        {analytics.duplicatedItems.length > 0 && (
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 mt-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Most Duplicated Items 🔁
            </h3>
            <div className="space-y-3">
              {analytics.duplicatedItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 rounded-lg p-4 flex justify-between items-center"
                >
                  <div className="flex-1">
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-gray-400 text-sm">
                      Purchased {item.count} times
                    </p>
                  </div>
                  <p className="text-purple-400 font-bold">
                    {formatCurrency(item.totalSpent)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            Share Your Results
          </h2>
          <ShareButton
            reportId={reportId}
            totalSpend={analytics.totalSpend}
            funniestRoast={roasts[0] || "My Amazon spending is legendary!"}
          />
        </div>

        <div className="text-center mt-12">
          <a
            href="/"
            className="text-purple-400 hover:text-purple-300 underline"
          >
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
