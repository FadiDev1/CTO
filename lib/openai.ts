import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing OPENAI_API_KEY environment variable");
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface RoastContext {
  totalSpend: number;
  orderCount: number;
  topCategories: Array<{ category: string; count: number }>;
  duplicatedItems: Array<{ name: string; count: number }>;
  yearRange: string;
}

export async function generateRoasts(context: RoastContext): Promise<string[]> {
  try {
    const prompt = `You are a witty but friendly comedian analyzing someone's Amazon shopping history. Generate 3 short, funny roasts (max 150 chars each) based on this data:

- Total spent: $${context.totalSpend.toLocaleString()}
- Number of orders: ${context.orderCount}
- Top categories: ${context.topCategories.map(c => c.category).join(", ")}
- Most duplicated items: ${context.duplicatedItems.map(d => `${d.name} (${d.count}x)`).join(", ")}
- Years: ${context.yearRange}

Make the roasts funny but light-hearted (not mean). Use emojis. Keep each roast under 150 characters.
Examples:
- "37 phone chargers? Pick one, king 👑"
- "Someone discovered Subscribe & Save at 2 AM 😅"
- "$5,000 on kitchen gadgets you've used twice 🍳"

Return only the 3 roasts, one per line, no numbering.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a witty comedian who creates funny but friendly roasts about shopping habits.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 300,
    });

    const content = completion.choices[0]?.message?.content || "";
    const roasts = content
      .split("\n")
      .filter((line) => line.trim().length > 0)
      .slice(0, 3);

    return roasts.length > 0
      ? roasts
      : [
          "Your Amazon habit is legendary 🏆",
          "Jeff Bezos sends you a holiday card 📬",
          "Prime membership paying for itself in entertainment value 🎭",
        ];
  } catch (error) {
    console.error("Error generating roasts:", error);
    return [
      "Your shopping game is strong 💪",
      "Amazon's favorite customer right here 🌟",
      "That's a lot of cardboard boxes ♻️",
    ];
  }
}

export async function categorizeProduct(productTitle: string): Promise<string> {
  try {
    const prompt = `Categorize this Amazon product into ONE of these categories: Electronics, Books, Home & Kitchen, Clothing & Accessories, Health & Beauty, Toys & Games, Sports & Outdoors, Grocery, Pet Supplies, Office Products, Other.

Product: "${productTitle}"

Return only the category name, nothing else.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 20,
    });

    const category = completion.choices[0]?.message?.content?.trim() || "Other";
    return category;
  } catch (error) {
    console.error("Error categorizing product:", error);
    return "Other";
  }
}
