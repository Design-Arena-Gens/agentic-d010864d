import { NextResponse } from "next/server";
import { generateAffiliatePlan, GeneratePayload } from "@/lib/generator";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<GeneratePayload>;

    if (!payload.niche || !payload.product || !payload.platform || !payload.goal) {
      return NextResponse.json(
        { error: "Missing required fields: niche, product, platform, goal." },
        { status: 400 },
      );
    }

    const mergedPayload: GeneratePayload = {
      product: payload.product,
      niche: payload.niche,
      platform: payload.platform,
      tone: payload.tone ?? "educational with data points",
      audience: payload.audience ?? "ambitious creators",
      goal: payload.goal,
      cadence: payload.cadence ?? "3x",
    };

    const plan = generateAffiliatePlan(mergedPayload);
    return NextResponse.json(plan);
  } catch (error) {
    console.error("[generate-plan] error", error);
    return NextResponse.json(
      { error: "Unable to generate plan. Please try again." },
      { status: 500 },
    );
  }
}
