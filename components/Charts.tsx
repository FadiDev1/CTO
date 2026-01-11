"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CATEGORY_COLORS } from "@/utils/constants";
import type { SpendingByYear, SpendingByMonth, CategoryBreakdown } from "@/lib/analytics";

interface ChartsProps {
  spendingByYear: SpendingByYear[];
  spendingByMonth: SpendingByMonth[];
  categoryBreakdown: CategoryBreakdown[];
}

export default function Charts({
  spendingByYear,
  spendingByMonth,
  categoryBreakdown,
}: ChartsProps) {
  return (
    <div className="space-y-8">
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6">Spending by Year</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={spendingByYear}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="year" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => `${Number(value || 0).toFixed(0)}`}
            />
            <Bar dataKey="amount" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6">Monthly Spending Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={spendingByMonth}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="month"
              stroke="#9ca3af"
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => `${Number(value || 0).toFixed(0)}`}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#ec4899"
              strokeWidth={3}
              dot={{ fill: "#ec4899", r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6">
        <h3 className="text-2xl font-bold text-white mb-6">Top Categories</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryBreakdown as any}
                dataKey="amount"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry: any) => `${entry.percentage.toFixed(1)}%`}
              >
                {categoryBreakdown.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value) => `${Number(value || 0).toFixed(0)}`}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-3">
            {categoryBreakdown.map((cat, index) => (
              <div key={cat.category} className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
                  }}
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white font-medium">{cat.category}</span>
                    <span className="text-gray-400">${cat.amount.toFixed(0)}</span>
                  </div>
                  <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
