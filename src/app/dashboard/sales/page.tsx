"use client"

import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Ticket, 
  TrendingUp, 
  ArrowUpRight, 
  DollarSign,
  Calendar
} from "lucide-react"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  Tooltip
} from "recharts"

const hourlySales = [
  { time: "08:00", sales: 12 },
  { time: "10:00", sales: 45 },
  { time: "12:00", sales: 82 },
  { time: "14:00", sales: 64 },
  { time: "16:00", sales: 91 },
  { time: "18:00", sales: 124 },
  { time: "20:00", sales: 156 },
  { time: "22:00", sales: 88 },
]

export default function TodaysSalesPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Today's sales</h1>
            <p className="text-muted-foreground text-sm">Real-time performance metrics for ticket volume and revenue generated today.</p>
          </div>
          <Badge variant="outline" className="px-3 py-1.5 bg-blue-50 text-blue-700 border-blue-100 font-bold">
            <Calendar className="h-4 w-4 mr-2" /> Live Analytics
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white rounded-xl">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sales</div>
                <Ticket className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">842</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +12.4% vs Yesterday
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white rounded-xl">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Today's Revenue</div>
                <DollarSign className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">$12,302.50</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Platform net: $1,230</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-accent rounded-xl">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Peak Hour</div>
                <TrendingUp className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">156 / hr</div>
              <p className="text-[10px] text-muted-foreground mt-1">Recorded between 20:00 - 21:00</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm overflow-hidden bg-white rounded-xl">
          <CardHeader className="bg-slate-50/50 border-b">
            <CardTitle className="text-lg">Velocity breakdown</CardTitle>
            <CardDescription>Sales distribution by hour across all event categories.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlySales}>
                  <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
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
      </div>
    </DashboardShell>
  )
}
