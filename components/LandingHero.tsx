"use client";

import { ArrowRight, TrendingDown, Package, CreditCard } from "lucide-react";
import { useState } from "react";

export default function LandingHero() {
  const [isLoading, setIsLoading] = useState(false);

  async function handleGetReport() {
    setIsLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
      });
      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
            Face your Amazon crimes in 2026 💀
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Upload your Amazon order history and get a brutally honest, beautifully designed report of your spending habits.
          </p>
          <button
            onClick={handleGetReport}
            disabled={isLoading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold px-12 py-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
          >
            {isLoading ? "Loading..." : "Get My Report – $9"}
            <ArrowRight className="w-6 h-6" />
          </button>
          <p className="text-gray-400 mt-4">One-time payment • Instant results • Share with friends</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
            <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingDown className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Spending Breakdown</h3>
            <p className="text-gray-300">See exactly where every dollar went with beautiful charts and insights</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
            <div className="bg-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI-Generated Roasts</h3>
            <p className="text-gray-300">Get funny, personalized commentary about your shopping habits</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
            <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Shareable Report</h3>
            <p className="text-gray-300">Download as PNG and share your Amazon wrapped with the world</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">What You'll Get</h2>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>Total lifetime spending + shocking comparisons</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>Year-by-year and month-by-month spending trends</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>Top spending categories with beautiful charts</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>Most duplicated items (because who needs 37 phone chargers?)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>AI-generated funny roasts about your shopping habits</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-400 text-xl">✓</span>
              <span>Downloadable shareable summary card</span>
            </li>
          </ul>
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm">
            Your data is processed securely and deleted after report generation. We never store your order history.
          </p>
        </div>
      </div>
    </div>
  );
}
