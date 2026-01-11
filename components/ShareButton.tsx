"use client";

import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import html2canvas from "html2canvas";

interface ShareButtonProps {
  reportId: string;
  totalSpend: number;
  funniestRoast: string;
}

export default function ShareButton({
  reportId,
  totalSpend,
  funniestRoast,
}: ShareButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateImage = async () => {
    setIsGenerating(true);
    try {
      const cardElement = document.getElementById("share-card");
      if (!cardElement) return;

      const canvas = await html2canvas(cardElement, {
        backgroundColor: "#1e1b4b",
        scale: 2,
      });

      const link = document.createElement("a");
      link.download = `amazon-regret-${reportId}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image");
    } finally {
      setIsGenerating(false);
    }
  };

  const shareUrl = () => {
    const url = `${window.location.origin}/report/${reportId}`;
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  return (
    <div>
      <div
        id="share-card"
        className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl p-8 mb-6 text-center"
      >
        <h3 className="text-3xl font-bold text-white mb-4">
          My Amazon Regret 2026 💀
        </h3>
        <p className="text-6xl font-bold text-white mb-4">
          ${totalSpend.toLocaleString()}
        </p>
        <p className="text-xl text-gray-200 mb-6 italic">&ldquo;{funniestRoast}&rdquo;</p>
        <p className="text-gray-300">Check yours at AmazonRegret.io</p>
      </div>

      <div className="flex gap-4 justify-center">
        <button
          onClick={generateImage}
          disabled={isGenerating}
          className="bg-purple-500 hover:bg-purple-600 text-white font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 inline-flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          {isGenerating ? "Generating..." : "Download Image"}
        </button>
        <button
          onClick={shareUrl}
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2"
        >
          <Share2 className="w-5 h-5" />
          Copy Link
        </button>
      </div>
    </div>
  );
}
