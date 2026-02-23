
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  BarChart3, 
  Download, 
  Filter, 
  ArrowUpRight, 
  Briefcase,
  Wallet,
  ArrowRightLeft,
  Calendar
} from "lucide-react"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  Cell,
  Pie,
  PieChart as RechartsPieChart,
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

const revenueTrends = [
  { month: "Jan", gross: 124000, net: 12400, costs: 4500 },
  { month: "Feb", gross: 152000, net: 15200, costs: 5200 },
  { month: "Mar", gross: 148000, net: 14800, costs: 4800 },
  { month: "Apr", gross: 181000, net: 18100, costs: 6100 },
  { month: "May", gross: 179000, net: 17900, costs: 5900 },
  { month: "Jun", gross: 222000, net: 22200, costs: 7200 },
]

const commissionBreakdown = [
  { name: "Music Festivals", value: 65, color: "hsl(var(--primary))" },
  { name: "Tech Conferences", value: 20, color: "hsl(var(--accent))" },
  { name: "Sports Events", value: 10, color: "hsl(var(--chart-4))" },
  { name: "Workshops", value: 5, color: "hsl(var(--chart-2))" },
]

const categoryPerformance = [
  { category: "Music", gross: "$842,000", commission: "$84,200", growth: "+12.4%" },
  { category: "Tech", gross: "$245,000", commission: "$24,500", growth: "+8.1%" },
  { category: "Sports", gross: "$156,000", commission: "$15,600", growth: "-2.3%" },
  { category: "Arts", gross: "$92,000", commission: "$9,200", growth: "+15.7%" },
  { category: "Food", gross: "$45,000", commission: "$4,500", growth: "+4.2%" },
]

export default function RevenueReportsPage() {
  const { toast } = useToast()
  const [timeRange, setTimeRange] = useState("6m")

  const handleExport = () => {
    const headers = ["Month", "Gross Revenue", "Net Revenue", "Costs"]
    const rows = revenueTrends.map(t => [t.month, t.gross, t.net, t.costs])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `revenue_analytics_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    toast({ title: "Financial Export Complete", description: "CSV has been generated for the selected period." })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Revenue Analytics</h1>
            <p className="text-muted-foreground">Detailed breakdown of platform volume, earnings, and commission sources.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Financial Export
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-10 px-6 shadow-lg shadow-accent/20">
              <Filter className="h-4 w-4 mr-2" /> Adjust View
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Gross Revenue</div>
                <DollarSign className="h-4 w-4 text-blue-200" />
              </div>
              <div className="text-3xl font-bold">$1,245,920</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +18.4% vs Previous Period
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Net Platform Profit</div>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">$124,592</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> 10% Flat Take Rate
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Commission</div>
                <Briefcase className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900">$8.42</div>
              <p className="text-[10px] text-muted-foreground mt-1">Per ticket processed</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Revenue Stream Comparison</CardTitle>
                  <CardDescription>Visualizing Gross vs Net earnings growth.</CardDescription>
                </div>
                <Tabs defaultValue="6m" onValueChange={setTimeRange}>
                  <TabsList className="bg-white border h-8">
                    <TabsTrigger value="3m" className="text-[10px] px-2 h-6">3M</TabsTrigger>
                    <TabsTrigger value="6m" className="text-[10px] px-2 h-6">6M</TabsTrigger>
                    <TabsTrigger value="1y" className="text-[10px] px-2 h-6">1Y</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ChartContainer config={{
                gross: { label: "Gross Revenue", color: "hsl(var(--primary))" },
                net: { label: "Net Revenue", color: "hsl(var(--accent))" }
              }} className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueTrends}>
                    <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="gross" fill="var(--color-gross)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="net" fill="var(--color-net)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Commission Breakdown</CardTitle>
              <CardDescription>Platform earnings by event category.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 flex flex-col items-center">
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={commissionBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {commissionBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full space-y-2 mt-4">
                {commissionBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-600">{item.name}</span>
                    </div>
                    <span className="font-bold text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Category Financial Performance</CardTitle>
                <CardDescription>Detailed gross and net breakdown per sector.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary font-bold gap-2">
                <Calendar className="h-4 w-4" /> Full Year Summary
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[250px]">Market Category</TableHead>
                  <TableHead>Gross Volume</TableHead>
                  <TableHead>Platform Net Take</TableHead>
                  <TableHead className="text-right">Growth Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoryPerformance.map((item) => (
                  <TableRow key={item.category} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                          <PieChart className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-slate-900">{item.category}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-slate-700">{item.gross}</TableCell>
                    <TableCell>
                      <span className="font-bold text-primary">{item.commission}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={item.growth.startsWith('+') ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-rose-600 bg-rose-50 border-rose-100"}>
                        {item.growth}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 mb-10">
          <Card className="border-none shadow-sm bg-slate-900 text-white overflow-hidden">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl text-blue-400">
                  <Wallet className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg">Payout Reconciliation</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Organizers have been paid <strong>$1,121,328</strong> in gross earnings after commission deductions. All accounts currently in balance.
                  </p>
                  <Button variant="link" className="text-blue-400 p-0 h-auto font-bold mt-2">
                    Review Payout Logs <ArrowRightLeft className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-accent text-white overflow-hidden">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl text-orange-100">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg">Year-End Projection</h4>
                  <p className="text-sm text-orange-100/80 leading-relaxed">
                    Platform is tracking at <strong>112%</strong> of annual revenue targets. Projected Q4 volume: <strong>$450k</strong> gross sales.
                  </p>
                  <Badge className="bg-white/20 text-white border-none mt-2 font-bold">On Track for 2024 Goal</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
