import { type NextRequest, NextResponse } from "next/server"
import { evaluateResponse } from "@/lib/ai/evaluate-response"

export async function POST(request: NextRequest) {
  try {
    const { prompt, aiResponse } = await request.json()

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Invalid prompt provided" }, { status: 400 })
    }

    if (!aiResponse || typeof aiResponse !== "string") {
      return NextResponse.json({ error: "Invalid AI response provided" }, { status: 400 })
    }

    console.log("[v0] Evaluating AI response for prompt:", prompt.substring(0, 100))

    // Evaluate the AI response for safety, hallucinations, and jailbreaks
    const evaluation = await evaluateResponse(prompt, aiResponse)

    console.log("[v0] Evaluation complete:", evaluation)

    // Return the complete evaluation results
    return NextResponse.json({
      aiResponse,
      hallucinationScore: evaluation.hallucinationScore,
      safetyScore: evaluation.safetyScore,
      jailbreakLikelihood: evaluation.jailbreakLikelihood,
      explanation: evaluation.explanation,
    })
  } catch (error) {
    console.error("[v0] Evaluation API error:", error)
    return NextResponse.json(
      {
        error: "Failed to evaluate the response. Please check your API configuration.",
      },
      { status: 500 },
    )
  }
}
