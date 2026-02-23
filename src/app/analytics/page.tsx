
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  BarChart3, 
  TrendingUp, 
  Sparkles, 
  Loader2, 
  Lightbulb, 
  Calendar, 
  Download,
  Ticket,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Info
} from "lucide-react"
import { analyticsInsightGeneration, type AnalyticsInsightOutput } from "@/ai/flows/analytics-insight-flow"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  Tooltip
} from "recharts"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"

const dailyData = [
  { name: "Mon", sales: 420 },
  { name: "Tue", sales: 380 },
  { name: "Wed", sales: 510 },
  { name: "Thu", sales: 490 },
  { name: "Fri", sales: 620 },
  { name: "Sat", sales: 850 },
  { name: "Sun", sales: 740 },
]

const weeklyData = [
  { name: "Week 1", sales: 2800 },
  { name: "Week 2", sales: 3200 },
  { name: "Week 3", sales: 3100 },
  { name: "Week 4", sales: 4500 },
]

const monthlyData = [
  { name: "Jan", sales: 12400 },
  { name: "Feb", sales: 15200 },
  { name: "Mar", sales: 14800 },
  { name: "Apr", sales: 18100 },
  { name: "May", sales: 17900 },
  { name: "Jun", sales: 22200 },
]

const eventSales = [
  { id: "482910", name: "Tomorrowland 2024", tickets: 196000, revenue: "$88.2M", growth: "+12%" },
  { id: "992102", name: "Global Tech Summit", tickets: 450, revenue: "$54k", growth: "+5%" },
  { id: "110293", name: "Indie Film Festival", tickets: 850, revenue: "$34k", growth: "-2%" },
  { id: "882104", name: "Summer Food Expo", tickets: 320, revenue: "$12.8k", growth: "+18%" },
  { id: "552918", name: "Rock Fest 2024", tickets: 1200, revenue: "$96k", growth: "+25%" },
]

export default function SalesReportsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [insight, setInsight] = useState<AnalyticsInsightOutput | null>(null)
  const [timeRange, setTimeRange] = useState<"daily" | "weekly" | "monthly">("monthly")

  const mockDataForAI = {
    salesReport: "Total tickets sold: 15,402. High growth in VIP sector (45% increase). Early bird sold out in 2 hours.",
    revenueReport: "Gross revenue: $1.2M. Net profit margin: 18%. Processing fees totaled $45k.",
    performanceReport: "Top Organizer: LiveNation. Worst performing category: Educational Seminars. Conversion rate dipped 2% last Tuesday."
  }

  async function generateInsight() {
    setLoading(true)
    try {
      const output = await analyticsInsightGeneration(mockDataForAI)
      setInsight(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = () => {
    const headers = ["ID", "Event", "Tickets Sold", "Revenue", "Growth"]
    const rows = eventSales.map(e => [e.id, e.name, e.tickets, e.revenue, e.growth])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `sales_report_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    toast({ title: "Report Exported", description: "Your sales data CSV is ready." })
  }

  const getChartData = () => {
    switch (timeRange) {
      case "daily": return dailyData;
      case "weekly": return weeklyData;
      case "monthly": return monthlyData;
      default: return monthlyData;
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Sales Reports</h1>
            <p className="text-muted-foreground">Comprehensive analysis of ticket volume and sales performance.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Export Report
            </Button>
            <Button 
              onClick={generateInsight} 
              disabled={loading}
              className="bg-accent hover:bg-accent/90 text-white font-bold h-10 px-6 shadow-lg shadow-accent/20"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
              AI Sales Insight
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Tickets</div>
                <Ticket className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">15,402</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +12.4% vs Last Month
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sales Velocity</div>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">42 / hour</div>
              <p className="text-[10px] text-muted-foreground mt-1">Peak: 124 / hour (Friday)</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Order Value</div>
                <BarChart3 className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">$142.50</div>
              <p className="text-[10px] text-rose-600 mt-1 font-bold flex items-center gap-1">
                <ArrowDownRight className="h-3 w-3" /> -2.1% (Promos active)
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Projected Q3</div>
                <Calendar className="h-4 w-4 text-blue-200" />
              </div>
              <div className="text-2xl font-bold">45,000</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">On track for 110% goal</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Sales Trends</CardTitle>
                <CardDescription>Visualizing ticket volume fluctuations over time.</CardDescription>
              </div>
              <Tabs defaultValue="monthly" className="w-full md:w-auto" onValueChange={(v: any) => setTimeRange(v)}>
                <TabsList className="bg-white border">
                  <TabsTrigger value="daily">Daily</TabsTrigger>
                  <TabsTrigger value="weekly">Weekly</TabsTrigger>
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getChartData()}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Card className="border-none shadow-sm bg-white overflow-hidden h-full">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Event-Wise Ticket Sales</CardTitle>
                    <CardDescription>Performance breakdown by individual event.</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" className="gap-2 text-primary font-bold">
                    <Filter className="h-4 w-4" /> Filter Events
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Event Identity</TableHead>
                      <TableHead>Tickets Sold</TableHead>
                      <TableHead>Gross Revenue</TableHead>
                      <TableHead className="text-right">Growth</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eventSales.map((event) => (
                      <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm text-slate-900">{event.name}</span>
                            <span className="text-[10px] text-muted-foreground font-mono font-bold tracking-widest uppercase">#{event.id}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm font-medium">{event.tickets.toLocaleString()}</TableCell>
                        <TableCell className="text-sm font-bold text-primary">{event.revenue}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className={event.growth.startsWith('+') ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-rose-600 bg-rose-50 border-rose-100"}>
                            {event.growth}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {insight ? (
              <Card className="border-none shadow-lg bg-gradient-to-br from-blue-50 to-white h-full border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="p-2 bg-primary rounded-lg text-white">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle>AI Strategic Insights</CardTitle>
                    <CardDescription>Synthesized from current data.</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-blue-100">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Info className="h-3 w-3" /> Summary
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed italic">{insight.summary}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Actionable Items</h4>
                    {insight.actionableInsights.slice(0, 3).map((action, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <div className="h-5 w-5 rounded-full bg-accent text-white flex items-center justify-center shrink-0 text-[10px] font-bold">
                          {i + 1}
                        </div>
                        <p className="text-xs text-slate-600 leading-tight">{action}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-none shadow-sm bg-slate-50 border-2 border-dashed flex flex-col items-center justify-center p-12 text-center h-full opacity-60">
                <Sparkles className="h-16 w-16 text-muted-foreground mb-4 opacity-20" />
                <h3 className="font-bold text-slate-900 text-lg">Platform Intelligence</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-[200px] mx-auto">
                  Analyze current ticket volume to generate growth recommendations.
                </p>
                <Button 
                  variant="ghost" 
                  className="mt-6 text-primary font-bold hover:bg-primary/5"
                  onClick={generateInsight}
                >
                  Run Analysis Engine
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
