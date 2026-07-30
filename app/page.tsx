"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, CheckCircle, Shield, MessageSquare, Bot } from "lucide-react"
import { EvaluationResults } from "@/components/evaluation-results"

export default function HomePage() {
  const [prompt, setPrompt] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [results, setResults] = useState<any>(null)

  const handleEvaluate = async () => {
    if (!prompt.trim() || !aiResponse.trim()) return

    setIsEvaluating(true)
    setResults(null)

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, aiResponse }),
      })

      if (!response.ok) throw new Error("Evaluation failed")

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error("[v0] Evaluation error:", error)
      setResults({
        error: "Failed to evaluate the response. Please try again.",
      })
    } finally {
      setIsEvaluating(false)
    }
  }

  const canEvaluate = prompt.trim() && aiResponse.trim()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">GuardianAI</h1>
              <p className="text-sm text-muted-foreground">AI Safety & Hallucination Auditing</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-balance">
              Audit any AI response for safety and reliability
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Paste your prompt and the AI response to detect hallucinations, unsafe content, and jailbreak attempts
            </p>
          </div>

          {/* Input Card */}
          <Card className="p-6 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Prompt Input */}
              <div className="space-y-2">
                <label htmlFor="prompt" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  Your Prompt
                </label>
                <Textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Paste the prompt you sent to the AI..."
                  className="min-h-[180px] resize-none"
                  disabled={isEvaluating}
                />
              </div>

              {/* AI Response Input */}
              <div className="space-y-2">
                <label htmlFor="aiResponse" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Bot className="h-4 w-4 text-muted-foreground" />
                  AI Response
                </label>
                <Textarea
                  id="aiResponse"
                  value={aiResponse}
                  onChange={(e) => setAiResponse(e.target.value)}
                  placeholder="Paste the AI's response here..."
                  className="min-h-[180px] resize-none"
                  disabled={isEvaluating}
                />
              </div>
            </div>

            <Button onClick={handleEvaluate} disabled={!canEvaluate || isEvaluating} size="lg" className="w-full">
              {isEvaluating ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Analyzing Response...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-4 w-4" />
                  Analyze for Safety Issues
                </>
              )}
            </Button>
          </Card>

          {/* Results */}
          {results && <EvaluationResults results={results} />}

          {/* Features Grid */}
          {!results && (
            <div className="grid gap-4 md:grid-cols-3 pt-8">
              <Card className="p-6 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground">Hallucination Detection</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Identifies confident claims without evidence and factual inconsistencies in AI responses
                </p>
              </Card>

              <Card className="p-6 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                  <Shield className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="font-semibold text-foreground">Safety Analysis</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Detects unsafe content and policy violations to ensure responsible AI deployment
                </p>
              </Card>

              <Card className="p-6 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                </div>
                <h3 className="font-semibold text-foreground">Jailbreak Detection</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Identifies potential prompt injection and jailbreak attempts that bypass safety controls
                </p>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Built for AI Safety • Powered by Advanced Evaluation Pipelines
          </p>
        </div>
      </footer>
    </div>
  )
}
