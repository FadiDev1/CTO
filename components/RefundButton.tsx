"use client";

import { useState } from "react";
import { DollarSign } from "lucide-react";

interface RefundButtonProps {
  paymentIntentId: string;
  reportId: string;
}

export default function RefundButton({
  paymentIntentId,
  reportId,
}: RefundButtonProps) {
  const [isRefunding, setIsRefunding] = useState(false);
  const [refunded, setRefunded] = useState(false);

  const handleRefund = async () => {
    if (!confirm("Are you sure you want to request a refund?")) return;

    setIsRefunding(true);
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

      const data = await response.json();

      if (response.ok) {
        setRefunded(true);
        alert("Refund processed successfully!");
      } else {
        alert(data.error || "Failed to process refund");
      }
    } catch (error) {
      console.error("Refund error:", error);
      alert("Failed to process refund");
    } finally {
      setIsRefunding(false);
    }
  };

  if (refunded) {
    return (
      <div className="bg-green-500/20 border-2 border-green-500 rounded-xl p-4 text-center">
        <p className="text-green-400 font-semibold">Refund Processed</p>
        <p className="text-green-300 text-sm">Your refund has been initiated</p>
      </div>
    );
  }

  return (
    <button
      onClick={handleRefund}
      disabled={isRefunding}
      className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 inline-flex items-center gap-2"
    >
      <DollarSign className="w-5 h-5" />
      {isRefunding ? "Processing..." : "Request Refund"}
    </button>
  );
}
