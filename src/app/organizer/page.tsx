
"use client"

import { useState, useEffect } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Ticket, 
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Clock,
  ExternalLink,
  ChevronRight,
  Activity,
  Plus,
  Users
} from "lucide-react"
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip
} from "recharts"
import { useProfile } from "@/components/profile-provider"
import Link from "next/link"

const organizerSalesData = [
  { name: "Day 1", total: 420 },
  { name: "Day 2", total: 850 },
  { name: "Day 3", total: 640 },
  { name: "Day 4", total: 1100 },
  { name: "Day 5", total: 980 },
  { name: "Day 6", total: 1450 },
  { name: "Day 7", total: 1200 },
]

export default function OrganizerDashboard() {
  const { adminName } = useProfile()
  const [greeting, setGreeting] = useState("Good morning")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 12 && hour < 17) setGreeting("Good afternoon")
    else if (hour >= 17) setGreeting("Good evening")
  }, [])

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold font-headline tracking-tight text-primary">
                  {greeting}, {adminName}
                </h1>
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  Organizer Dashboard <span className="text-slate-300">•</span> <span className="font-bold text-slate-900">LiveNation Global</span>
                  <Badge variant="secondary" className="text-[10px] h-5 bg-orange-50 text-orange-700">VERIFIED ORGANIZER</Badge>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild className="font-bold border-slate-200">
              <Link href="/finance/payouts">Withdraw Funds</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90 gap-2 shadow-lg shadow-primary/20 font-bold">
              <Link href="/events/create">
                <Plus className="h-4 w-4" /> New Event
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">My Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,450.00</div>
              <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3 text-emerald-500" /> +15% this week
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Active Events</CardTitle>
              <Calendar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-[10px] text-blue-600 font-bold">3 closing soon</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Total Tickets Sold</CardTitle>
              <Ticket className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">Across all listings</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-blue-100">Avg. Satisfaction</CardTitle>
              <Users className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.9 / 5.0</div>
              <p className="text-[10px] text-blue-200 mt-1">Based on 450 reviews</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          {/* Main Chart */}
          <Card className="lg:col-span-4 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Sales Velocity</CardTitle>
                  <CardDescription>Ticket sales performance over the last 7 days.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white border-emerald-100 text-emerald-700">
                  <TrendingUp className="h-3 w-3 mr-1" /> Trending Up
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={organizerSalesData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}`} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', shadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions / Tips */}
          <Card className="lg:col-span-3 border-none shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-5 w-5 text-accent fill-accent" />
                <CardTitle className="text-lg">Organizer Insights</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Personalized recommendations for your events.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 flex-1">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-2">High Demand Alert</h4>
                <p className="text-sm leading-relaxed">
                  "Summer Music Fest" tickets are selling 40% faster than usual. We suggest releasing the <strong>VIP Tier 2</strong> tickets ahead of schedule.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Customer Loyalty</h4>
                <p className="text-sm leading-relaxed italic">
                  85% of your buyers are repeat customers. A "Thank You" promo code for their next purchase could drive even higher retention.
                </p>
              </div>
            </CardContent>
            <CardFooter className="pt-0 pb-6">
              <Button asChild className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-11 shadow-lg shadow-accent/20">
                <Link href="/marketing/promo-codes">Create Loyalty Reward</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Bottom Activity Table */}
        <Card className="border-none shadow-sm bg-white overflow-hidden mb-10">
          <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Event Activity</CardTitle>
              <CardDescription>Real-time updates from your active ticket listings.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary font-bold gap-2" asChild>
              <Link href="/events">
                View All Events <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              {[
                { event: "Summer Music Fest", user: "Alice Chen", action: "purchased 2 VIP tickets", time: "2m ago", amount: "+$450.00" },
                { event: "Deep House Night", user: "Marc Rossi", action: "checked in to event", time: "15m ago", amount: "Attendee" },
                { event: "Summer Music Fest", user: "Elena Gilbert", action: "purchased 4 GA tickets", time: "1h ago", amount: "+$320.00" },
                { event: "Tech Workshop", user: "System", action: "automated payout processed", time: "3h ago", amount: "-$1,200.00" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.action} for <span className="font-medium text-primary">{activity.event}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${activity.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {activity.amount}
                    </p>
                    <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
