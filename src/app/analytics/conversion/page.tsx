
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Users, 
  ShoppingCart, 
  TrendingUp, 
  MousePointer2, 
  ArrowUpRight, 
  Download, 
  Filter,
  BarChart3,
  Target,
  Zap,
  Info
} from "lucide-react"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart"
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  CartesianGrid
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

const funnelData = [
  { month: "Jan", visitors: 120000, purchases: 4200 },
  { month: "Feb", visitors: 150000, purchases: 5100 },
  { month: "Mar", visitors: 140000, purchases: 4800 },
  { month: "Apr", visitors: 180000, purchases: 6500 },
  { month: "May", visitors: 175000, purchases: 6200 },
  { month: "Jun", visitors: 210000, purchases: 8400 },
]

const categoryConversion = [
  { category: "Music Festivals", rate: "4.8%", visitors: "840k", change: "+0.5%" },
  { category: "Tech Conferences", rate: "3.2%", visitors: "210k", change: "+1.2%" },
  { category: "Sports Events", rate: "2.1%", visitors: "150k", change: "-0.2%" },
  { category: "Art Exhibitions", rate: "5.4%", visitors: "92k", change: "+0.8%" },
  { category: "Food & Drink", rate: "6.1%", visitors: "45k", change: "+2.1%" },
]

export default function ConversionAnalyticsPage() {
  const { toast } = useToast()

  const handleExport = () => {
    const headers = ["Month", "Visitors", "Purchases", "Conversion %"]
    const rows = funnelData.map(f => [f.month, f.visitors, f.purchases, ((f.purchases/f.visitors)*100).toFixed(2)])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `funnel_analytics_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    toast({ title: "Funnel Data Exported", description: "CSV summary of the conversion funnel has been saved." })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-emerald-50 rounded-xl">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Conversion Analytics</h1>
            </div>
            <p className="text-muted-foreground text-sm">Measure performance efficiency by analyzing the relationship between website visitors and actual ticket purchases.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Funnel Export
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Visitors</div>
                <Users className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">1.24M</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +15.2% vs Last Period
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ticket Purchases</div>
                <ShoppingCart className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">45,280</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +8.4% Conversion Growth
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Avg. Conversion Rate</div>
                <Zap className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">3.65%</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Industry Benchmark: 2.5%</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-rose-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Abandonment Rate</div>
                <MousePointer2 className="h-4 w-4 text-rose-500" />
              </div>
              <div className="text-2xl font-bold">12.4%</div>
              <p className="text-[10px] text-rose-600 mt-1 font-medium italic">At Checkout Stage</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Conversion Funnel Trend</CardTitle>
                  <CardDescription>Visualizing traffic vs. success over 6 months.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white">Efficiency: Optimal</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ChartContainer config={{
                visitors: { label: "Visitors", color: "hsl(var(--primary))" },
                purchases: { label: "Purchases", color: "hsl(var(--accent))" }
              }} className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={funnelData}>
                    <defs>
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-visitors)" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="var(--color-visitors)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-purchases)" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="var(--color-purchases)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area 
                      type="monotone" 
                      dataKey="visitors" 
                      stroke="var(--color-visitors)" 
                      fillOpacity={1} 
                      fill="url(#colorVisitors)" 
                      strokeWidth={2}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="purchases" 
                      stroke="var(--color-purchases)" 
                      fillOpacity={1} 
                      fill="url(#colorPurchases)" 
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Category Efficiency</CardTitle>
              <CardDescription>Understanding marketing effectiveness per sector.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead>Conv. Rate</TableHead>
                    <TableHead className="text-right">Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categoryConversion.map((item) => (
                    <TableRow key={item.category}>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-slate-900">{item.category}</span>
                          <span className="text-[10px] text-muted-foreground">{item.visitors} Visitors</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1 w-20">
                          <span className="text-xs font-bold text-primary">{item.rate}</span>
                          <Progress value={parseFloat(item.rate) * 10} className="h-1" />
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className={item.change.startsWith('+') ? "text-emerald-600 border-emerald-100 bg-emerald-50" : "text-rose-600 border-rose-100 bg-rose-50"}>
                          {item.change}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-start gap-4 mb-10">
          <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600 shrink-0">
            <Info className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900">Strategic Performance Insight</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Conversion rate is the primary metric for <strong>performance efficiency</strong>. It is calculated by dividing the total number of ticket purchases by the total number of unique website visitors. High rates in the "Art Exhibitions" and "Food & Drink" categories suggest that targeted social media marketing is highly effective for these niche sectors, while lower rates in "Sports" indicate a need for improved landing page optimization or pricing strategy review.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
