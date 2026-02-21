
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, Sparkles, Loader2, Lightbulb, PieChart, Info } from "lucide-react"
import { analyticsInsightGeneration, type AnalyticsInsightOutput } from "@/ai/flows/analytics-insight-flow"

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(false)
  const [insight, setInsight] = useState<AnalyticsInsightOutput | null>(null)

  const mockData = {
    salesReport: "Total tickets sold: 15,402. High growth in VIP sector (45% increase). Early bird sold out in 2 hours.",
    revenueReport: "Gross revenue: $1.2M. Net profit margin: 18%. Processing fees totaled $45k.",
    performanceReport: "Top Organizer: LiveNation. Worst performing category: Educational Seminars. Conversion rate dipped 2% last Tuesday."
  }

  async function generateInsight() {
    setLoading(true)
    try {
      const output = await analyticsInsightGeneration(mockData)
      setInsight(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Analytics & Insights</h1>
            <p className="text-muted-foreground">Deep dive into platform performance and AI-driven growth strategies.</p>
          </div>
          <Button 
            onClick={generateInsight} 
            disabled={loading}
            className="bg-primary hover:bg-primary/90"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
            Generate AI Summary
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">4.82%</div>
              <p className="text-xs text-muted-foreground">+0.4% from last period</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[48%]" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Growth Metric</CardTitle>
                <BarChart3 className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">+22.5%</div>
              <p className="text-xs text-muted-foreground">User acquisition velocity</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[62%]" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Return Rate</CardTitle>
                <PieChart className="h-4 w-4 text-orange-500" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">1.2%</div>
              <p className="text-xs text-muted-foreground">Refund and chargeback ratio</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-[12%]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {insight && (
          <Card className="border-none shadow-lg bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="p-2 bg-primary rounded-lg text-white">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <CardTitle>AI Strategic Insights</CardTitle>
                <CardDescription>Generated from current period sales and performance reports.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
                <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                  <Info className="h-4 w-4" /> Performance Executive Summary
                </h4>
                <p className="text-slate-700 leading-relaxed italic">{insight.summary}</p>
              </div>
              
              <div>
                <h4 className="font-bold text-slate-900 mb-4 px-1">Actionable Recommendations</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {insight.actionableInsights.map((action, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-blue-200 transition-colors">
                      <div className="h-6 w-6 rounded-full bg-accent text-white flex items-center justify-center shrink-0 font-bold text-xs">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate-700">{action}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!insight && !loading && (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50 border-2 border-dashed rounded-3xl opacity-60">
            <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No strategic insights generated yet</h3>
            <p className="text-sm text-muted-foreground mb-6">Click the button above to let AI analyze your reports.</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="font-medium">Synthesizing platform data...</p>
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
