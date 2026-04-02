import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import dbConnect from "@/lib/mongodb";
import Business from "@/models/Business";

// Helper: retry with delay for rate-limited API calls
async function callGeminiWithRetry(
  ai: InstanceType<typeof GoogleGenAI>,
  prompt: string,
  maxRetries = 3
): Promise<string> {
  const models = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-1.5-flash"];

  for (const model of models) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Attempt ${attempt}/${maxRetries} with model: ${model}`);
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
        });
        const text = response.text;
        if (text) {
          console.log(`Success with model: ${model} on attempt ${attempt}`);
          return text;
        }
        throw new Error("Empty response from AI");
      } catch (err: any) {
        const errMsg = err.message || String(err);
        console.error(`Model ${model} attempt ${attempt} failed:`, errMsg);

        // If rate limited (429), wait and retry
        if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota")) {
          const waitTime = attempt * 15; // 15s, 30s, 45s
          console.log(`Rate limited. Waiting ${waitTime}s before retry...`);
          await new Promise((resolve) => setTimeout(resolve, waitTime * 1000));
          continue;
        }

        // If model not found, skip to next model immediately
        if (errMsg.includes("not found") || errMsg.includes("NOT_FOUND") || errMsg.includes("not supported")) {
          console.log(`Model ${model} not available, trying next model...`);
          break; // break inner retry loop, try next model
        }

        // For other errors, throw immediately
        throw err;
      }
    }
  }

  throw new Error("All AI models failed after retries. Please try again in a minute.");
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "GEMINI_API_KEY is not configured in .env.local" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const body = await req.json();
    console.log("Onboarding Request Body:", body);
    const { website, type, audience, location, products } = body;

    // Connect to DB
    console.log("Connecting to MongoDB...");
    await dbConnect();
    console.log("MongoDB Connected Successfully");

    // The Master Prompt
    const masterPrompt = `
You are an expert AI marketing strategist.

Analyze the following business:

Business Details:
- Website: ${website}
- Type: ${type}
- Audience: ${audience}
- Location: ${location}
- Products: ${products}

Generate:
1. Business Profile
2. Target Persona
3. Brand Tone
4. Content Strategy
5. Weekly Calendar (7 days)
6. 3 Captions with hooks, body text, and CTAs (MUST be exactly 3 different captions)
7. 3 Campaign Ideas
8. Ad Strategy
9. Performance Metrics (mock realistic)
10. 3 Creative Post Ideas with title and visual description (MUST be exactly 3 different ideas)
11. 15 Branded Hashtags relevant to the business (mix of niche, trending, and branded)

Output STRICT JSON format matching the structure below. DO NOT wrap the output in markdown codeblocks like \`\`\`json. Return only pure JSON object.
{
  "profile": { "summary": "", "mission": "" },
  "persona": { "name": "", "age": "", "interests": [], "painPoints": [] },
  "brandTone": { "voice": "", "keywords": [] },
  "contentStrategy": { "pillars": [], "frequency": "" },
  "calendar": [
    { "day": 1, "topic": "", "format": "", "time": "" },
    { "day": 2, "topic": "", "format": "", "time": "" },
    { "day": 3, "topic": "", "format": "", "time": "" },
    { "day": 4, "topic": "", "format": "", "time": "" },
    { "day": 5, "topic": "", "format": "", "time": "" },
    { "day": 6, "topic": "", "format": "", "time": "" },
    { "day": 7, "topic": "", "format": "", "time": "" }
  ],
  "captions": [
    { "hook": "", "body": "", "cta": "" },
    { "hook": "", "body": "", "cta": "" },
    { "hook": "", "body": "", "cta": "" }
  ],
  "postIdeas": [
    { "title": "", "description": "" },
    { "title": "", "description": "" },
    { "title": "", "description": "" }
  ],
  "hashtags": ["#example1", "#example2", "#example3", "#example4", "#example5", "#example6", "#example7", "#example8", "#example9", "#example10", "#example11", "#example12", "#example13", "#example14", "#example15"],
  "campaigns": [
    { "name": "", "concept": "", "duration": "", "expectedOutcome": "" }
  ],
  "adStrategy": { "budget": "", "platform": "", "format": "", "goal": "" },
  "metrics": { "ctr": "", "cpc": "", "roas": "", "conversions": 0, "insights": "" }
}
`;

    // Call Gemini with retry logic and model fallback
    const responseText = await callGeminiWithRetry(ai, masterPrompt);
    console.log("Raw Response Text length:", responseText.length);

    // Clean up potential markdown formatting
    const jsonString = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    let strategyData;
    try {
      strategyData = JSON.parse(jsonString);
      console.log("JSON Parse Success");
    } catch (err) {
      console.error("Failed to parse Gemini output. Raw text:", responseText);
      throw new Error("Invalid output from AI: " + (err as Error).message);
    }

    // Fetch Image from Unsplash
    let imageUrl = "";
    if (process.env.UNSPLASH_ACCESS_KEY) {
      try {
        const unsplashRes = await fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(type)}&client_id=${process.env.UNSPLASH_ACCESS_KEY}&per_page=1`
        );
        const unsplashData = await unsplashRes.json();
        if (unsplashData.results && unsplashData.results.length > 0) {
          imageUrl = unsplashData.results[0].urls.regular;
        }
      } catch (e) {
        console.error("Unsplash fetch failed", e);
      }
    }
    strategyData.imageUrl = imageUrl;

    // Save to MongoDB
    const newBusiness = await Business.create({
      website,
      type,
      audience,
      location,
      products,
      strategy: strategyData,
    });

    return NextResponse.json({ success: true, data: newBusiness });

  } catch (error: any) {
    console.error("Error in onboarding API:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
