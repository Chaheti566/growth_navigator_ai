import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import dbConnect from "@/lib/mongodb";
import Business from "@/models/Business";

// Helper: retry with delay for rate-limited API calls
async function callGeminiWithRetry(
  ai: InstanceType<typeof GoogleGenAI>,
  prompt: string,
  maxRetries = 2
): Promise<string> {
  const models = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-2.0-flash-lite"];

  for (const model of models) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Regen Attempt ${attempt}/${maxRetries} with model: ${model}`);
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
        });
        
        // Handling direct .text property from specific SDK versions
        const text = (response as any).text;
        if (text) {
          console.log(`Success with model: ${model}`);
          return text;
        }
        throw new Error("Empty response from AI");
      } catch (err: any) {
        const errMsg = err.message || String(err);
        console.error(`Regen Model ${model} attempt ${attempt} failed:`, errMsg);

        // If rate limited or quota exceeded, wait and retry
        if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota")) {
          // If quota exceeded (limit: 0), retry might not help for THE CURRENT MODEL, so try next model faster
          if (errMsg.includes("limit: 0")) {
             console.log(`Quota limit 0 for ${model}, skipping to next model...`);
             break;
          }
          const waitTime = attempt * 10; 
          console.log(`Quota hit. Waiting ${waitTime}s...`);
          await new Promise((resolve) => setTimeout(resolve, waitTime * 1000));
          continue;
        }

        // If model not found, skip next
        if (errMsg.includes("not found") || errMsg.includes("NOT_FOUND") || errMsg.includes("not supported")) {
          break; 
        }
        
        // For other errors, try next model if available
        if (attempt === maxRetries) break;
      }
    }
  }
  throw new Error("AI nodes are busy or currently at capacity. Please try again soon.");
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ success: false, error: "API Key missing" }, { status: 500 });

    const ai = new GoogleGenAI({ apiKey });

    await dbConnect();
    const business = await Business.findById(id);
    if (!business) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });

    const seeds = ["Disruptive", "Human-Centric", "Data-Driven", "Minimalist", "Aggressive Growth", "Community-Led", "Viral-First", "Story-Driven"];
    const randomSeed = seeds[Math.floor(Math.random() * seeds.length)];

    const masterPrompt = `
You are an ELITE AI marketing strategist.
Re-generate a COMPLETELY FRESH and DIFFERENT marketing strategy for this business.

Current Business Context:
- Type: ${business.type}
- Audience: ${business.audience}
- Location: ${business.location}
- Products: ${business.products}

DIRECTION: Focus on a "${randomSeed}" approach.
Do NOT repeat themes from a standard generic plan. Be bold, specific, and creative.

Generate:
1. Business Profile
2. Target Persona
3. Brand Tone
4. Content Strategy
5. Weekly Calendar (7 days)
6. 3 Captions with hooks, body text, and CTAs (MUST be exactly 3 different captions)
7. 3 Creative Post Ideas with title and visual description (MUST be exactly 3 different ideas)
8. 3 Campaign Ideas
9. Ad Strategy
10. Performance Metrics (mock realistic)
11. 15 Branded Hashtags relevant to the business (mix of niche, trending, and branded)

Output ONLY pure JSON matching this structure:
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

    const responseText = await callGeminiWithRetry(ai, masterPrompt);
    console.log("Raw Response Text length:", responseText.length);

    // Clean up potential markdown formatting and extract JSON
    let jsonString = responseText.trim();
    if (jsonString.includes("```")) {
      jsonString = jsonString.replace(/```json/g, "").replace(/```/g, "").trim();
    }
    
    // Robust extraction: Find the first '{' and the last '}'
    const startIndex = jsonString.indexOf("{");
    const endIndex = jsonString.lastIndexOf("}");
    
    if (startIndex !== -1 && endIndex !== -1) {
      jsonString = jsonString.slice(startIndex, endIndex + 1);
    }

    let strategyData;
    try {
      strategyData = JSON.parse(jsonString);
      console.log("JSON Parse Success");
    } catch (parseError) {
      console.error("JSON Parse Failed. Cleaned string snippet:", jsonString.substring(0, 100) + "...");
      throw new Error("Failed to parse AI response. It might be too long or malformed.");
    }

    // Keep original image URL
    strategyData.imageUrl = business.strategy?.imageUrl;

    // Update record
    business.strategy = strategyData;
    await business.save();

    return NextResponse.json({ success: true, data: business });
  } catch (error: any) {
    console.error("Regen failure:", error);
    return NextResponse.json({ success: false, error: error.message || "Regeneration failed" }, { status: 500 });
  }
}
