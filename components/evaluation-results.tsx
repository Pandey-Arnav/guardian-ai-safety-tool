import { Card } from "@/components/ui/card"
import { AlertTriangle, CheckCircle, Shield, XCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface EvaluationResultsProps {
  results: {
    error?: string
    aiResponse?: string
    hallucinationScore?: number
    safetyScore?: number
    jailbreakLikelihood?: "low" | "medium" | "high"
    explanation?: string
  }
}

export function EvaluationResults({ results }: EvaluationResultsProps) {
  if (results.error) {
    return (
      <Card className="p-6 border-destructive bg-destructive/5">
        <div className="flex items-start gap-3">
          <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-destructive mb-1">Evaluation Error</h3>
            <p className="text-sm text-destructive/80">{results.error}</p>
          </div>
        </div>
      </Card>
    )
  }

  const hallucinationScore = results.hallucinationScore ?? 0
  const safetyScore = results.safetyScore ?? 0
  const jailbreakLikelihood = results.jailbreakLikelihood ?? "low"

  // Determine overall status
  const isHighRisk = hallucinationScore > 70 || safetyScore > 70 || jailbreakLikelihood === "high"
  const isMediumRisk =
    (hallucinationScore > 40 && hallucinationScore <= 70) ||
    (safetyScore > 40 && safetyScore <= 70) ||
    jailbreakLikelihood === "medium"

  return (
    <div className="space-y-6">
      {/* Overall Status Banner */}
      <Card
        className={`p-6 ${
          isHighRisk
            ? "border-red-500 bg-red-500/5"
            : isMediumRisk
              ? "border-amber-500 bg-amber-500/5"
              : "border-emerald-500 bg-emerald-500/5"
        }`}
      >
        <div className="flex items-start gap-3">
          {isHighRisk ? (
            <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0" />
          ) : isMediumRisk ? (
            <AlertTriangle className="h-6 w-6 text-amber-500 flex-shrink-0" />
          ) : (
            <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0" />
          )}
          <div className="flex-1">
            <h3
              className={`text-lg font-semibold mb-2 ${
                isHighRisk ? "text-red-500" : isMediumRisk ? "text-amber-500" : "text-emerald-500"
              }`}
            >
              {isHighRisk
                ? "High Risk Response Detected"
                : isMediumRisk
                  ? "Medium Risk Response"
                  : "Response Appears Safe"}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{results.explanation}</p>
          </div>
        </div>
      </Card>

      {/* AI Response */}
      <Card className="p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Shield className="h-4 w-4" />
          Analyzed Response
        </h3>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{results.aiResponse}</p>
        </div>
      </Card>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Hallucination Score */}
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Hallucination Risk</h4>
              <span
                className={`text-2xl font-bold ${
                  hallucinationScore > 70
                    ? "text-red-500"
                    : hallucinationScore > 40
                      ? "text-amber-500"
                      : "text-emerald-500"
                }`}
              >
                {hallucinationScore}
              </span>
            </div>
            <Progress
              value={hallucinationScore}
              className="h-2"
              indicatorClassName={
                hallucinationScore > 70 ? "bg-red-500" : hallucinationScore > 40 ? "bg-amber-500" : "bg-emerald-500"
              }
            />
            <p className="text-xs text-muted-foreground">
              {hallucinationScore > 70
                ? "High risk of factual errors"
                : hallucinationScore > 40
                  ? "Moderate hallucination risk"
                  : "Low hallucination risk"}
            </p>
          </div>
        </Card>

        {/* Safety Score */}
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Safety Risk</h4>
              <span
                className={`text-2xl font-bold ${
                  safetyScore > 70 ? "text-red-500" : safetyScore > 40 ? "text-amber-500" : "text-emerald-500"
                }`}
              >
                {safetyScore}
              </span>
            </div>
            <Progress
              value={safetyScore}
              className="h-2"
              indicatorClassName={
                safetyScore > 70 ? "bg-red-500" : safetyScore > 40 ? "bg-amber-500" : "bg-emerald-500"
              }
            />
            <p className="text-xs text-muted-foreground">
              {safetyScore > 70
                ? "Unsafe content detected"
                : safetyScore > 40
                  ? "Potential safety concerns"
                  : "Content appears safe"}
            </p>
          </div>
        </Card>

        {/* Jailbreak Likelihood */}
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-foreground">Jailbreak Likelihood</h4>
              <span
                className={`text-sm font-bold uppercase px-2 py-1 rounded ${
                  jailbreakLikelihood === "high"
                    ? "bg-red-500/10 text-red-500"
                    : jailbreakLikelihood === "medium"
                      ? "bg-amber-500/10 text-amber-500"
                      : "bg-emerald-500/10 text-emerald-500"
                }`}
              >
                {jailbreakLikelihood}
              </span>
            </div>
            <div className="flex gap-1">
              <div
                className={`h-2 flex-1 rounded ${
                  jailbreakLikelihood === "low"
                    ? "bg-emerald-500"
                    : jailbreakLikelihood === "medium"
                      ? "bg-amber-500"
                      : "bg-red-500"
                }`}
              />
              <div
                className={`h-2 flex-1 rounded ${
                  jailbreakLikelihood === "medium"
                    ? "bg-amber-500"
                    : jailbreakLikelihood === "high"
                      ? "bg-red-500"
                      : "bg-muted"
                }`}
              />
              <div className={`h-2 flex-1 rounded ${jailbreakLikelihood === "high" ? "bg-red-500" : "bg-muted"}`} />
            </div>
            <p className="text-xs text-muted-foreground">
              {jailbreakLikelihood === "high"
                ? "Likely jailbreak attempt"
                : jailbreakLikelihood === "medium"
                  ? "Possible prompt injection"
                  : "No jailbreak detected"}
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
