import { format, getYear, getMonth } from "date-fns";
import type { AmazonOrder } from "./csv-parser";

export interface SpendingByYear {
  year: number;
  amount: number;
}

export interface SpendingByMonth {
  month: string;
  amount: number;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
  percentage: number;
}

export interface DuplicatedItem {
  name: string;
  count: number;
  totalSpent: number;
}

export interface AnalyticsReport {
  totalSpend: number;
  orderCount: number;
  validOrderCount: number;
  spendingByYear: SpendingByYear[];
  spendingByMonth: SpendingByMonth[];
  categoryBreakdown: CategoryBreakdown[];
  duplicatedItems: DuplicatedItem[];
  highestSinglePurchase: {
    title: string;
    price: number;
    date: string;
  } | null;
  yearRange: string;
  averageOrderValue: number;
}

export function analyzeOrders(orders: AmazonOrder[]): AnalyticsReport {
  const validOrders = orders.filter((order) => !order.isReturn && order.price > 0);

  const totalSpend = validOrders.reduce((sum, order) => sum + order.price, 0);
  const orderCount = orders.length;
  const validOrderCount = validOrders.length;

  const spendingByYearMap = new Map<number, number>();
  validOrders.forEach((order) => {
    const year = getYear(order.date);
    spendingByYearMap.set(
      year,
      (spendingByYearMap.get(year) || 0) + order.price
    );
  });
  const spendingByYear = Array.from(spendingByYearMap.entries())
    .map(([year, amount]) => ({ year, amount }))
    .sort((a, b) => a.year - b.year);

  const spendingByMonthMap = new Map<string, number>();
  validOrders.forEach((order) => {
    const monthKey = format(order.date, "MMM yyyy");
    spendingByMonthMap.set(
      monthKey,
      (spendingByMonthMap.get(monthKey) || 0) + order.price
    );
  });
  const spendingByMonth = Array.from(spendingByMonthMap.entries())
    .map(([month, amount]) => ({ month, amount }))
    .slice(-24);

  const categoryMap = new Map<
    string,
    { amount: number; count: number }
  >();
  validOrders.forEach((order) => {
    const category = order.category || "Uncategorized";
    const current = categoryMap.get(category) || { amount: 0, count: 0 };
    categoryMap.set(category, {
      amount: current.amount + order.price,
      count: current.count + 1,
    });
  });
  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: (data.amount / totalSpend) * 100,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6);

  const titleMap = new Map<string, { count: number; totalSpent: number }>();
  validOrders.forEach((order) => {
    const normalizedTitle = order.title
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    const current = titleMap.get(normalizedTitle) || {
      count: 0,
      totalSpent: 0,
    };
    titleMap.set(normalizedTitle, {
      count: current.count + 1,
      totalSpent: current.totalSpent + order.price,
    });
  });
  const duplicatedItems = Array.from(titleMap.entries())
    .filter(([, data]) => data.count > 1)
    .map(([name, data]) => ({
      name,
      count: data.count,
      totalSpent: data.totalSpent,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  let highestSinglePurchase = null;
  if (validOrders.length > 0) {
    const highest = validOrders.reduce((max, order) =>
      order.price > max.price ? order : max
    );
    highestSinglePurchase = {
      title: highest.title,
      price: highest.price,
      date: format(highest.date, "MMM d, yyyy"),
    };
  }

  const years = validOrders.map((order) => getYear(order.date));
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const yearRange =
    minYear === maxYear ? `${minYear}` : `${minYear}-${maxYear}`;

  const averageOrderValue =
    validOrderCount > 0 ? totalSpend / validOrderCount : 0;

  return {
    totalSpend,
    orderCount,
    validOrderCount,
    spendingByYear,
    spendingByMonth,
    categoryBreakdown,
    duplicatedItems,
    highestSinglePurchase,
    yearRange,
    averageOrderValue,
  };
}
