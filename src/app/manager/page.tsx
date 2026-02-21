
"use client"

import { useState, useEffect } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign, 
  Ticket, 
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Building2,
  CheckCircle2,
  Clock,
  Briefcase,
  ExternalLink,
  ChevronRight,
  MoreVertical,
  Activity
} from "lucide-react"
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from "recharts"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

const companyData = [
  { name: "Week 1", total: 12000 },
  { name: "Week 2", total: 18500 },
  { name: "Week 3", total: 15200 },
  { name: "Week 4", total: 22400 },
]

const organizerStats = [
  { name: "John Events", sales: 420, revenue: "$12k", rating: 4.8 },
  { name: "Tech Team", sales: 210, revenue: "$8.4k", rating: 4.9 },
  { name: "Music Hub", sales: 850, revenue: "$34k", rating: 4.5 },
]

export default function ManagerDashboard() {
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
              <div className="p-2 bg-primary rounded-lg text-white">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold font-headline tracking-tight text-primary">
                  {greeting}, Manager
                </h1>
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  Managing <span className="font-bold text-slate-900">Global Tech Solutions Portfolio</span>
                  <Badge variant="secondary" className="text-[10px] h-5 bg-blue-50 text-blue-700">CORPORATE</Badge>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button className="bg-primary hover:bg-primary/90 gap-2 shadow-lg shadow-primary/20 font-bold">
              <ShieldCheck className="h-4 w-4" /> Portfolio Audit
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Payout Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$42,500.00</div>
              <p className="text-[10px] text-muted-foreground mt-1">Ready for withdrawal</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Active Events</CardTitle>
              <Calendar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-[10px] text-emerald-600 font-bold">+2 since last week</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Total Tickets</CardTitle>
              <Ticket className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">Across all organizers</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-blue-100">Success Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.2%</div>
              <p className="text-[10px] text-blue-200 mt-1">Completion accuracy</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          {/* Main Chart */}
          <Card className="lg:col-span-4 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Revenue Stream</CardTitle>
                  <CardDescription>Company sales performance over the current month.</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-primary font-bold">Download Report</Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={companyData}>
                    <defs>
                      <linearGradient id="managerColorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', shadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#managerColorRevenue)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Organizer Performance */}
          <Card className="lg:col-span-3 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg">Top Organizers</CardTitle>
              <CardDescription>Performing creators in your company.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {organizerStats.map((org, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        {org.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{org.name}</p>
                        <p className="text-[10px] text-muted-foreground">{org.sales} Tickets Sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{org.revenue}</p>
                      <p className="text-[10px] text-emerald-600 font-bold">⭐ {org.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="bg-slate-50/50 border-t py-3">
              <Button variant="ghost" className="w-full text-xs font-bold text-primary gap-2" asChild>
                <Link href="/users/organizers">
                  View All Organizers <ChevronRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Bottom Grid */}
        <div className="grid gap-6 lg:grid-cols-5 mb-10">
          <Card className="lg:col-span-3 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg">Recent Company Activity</CardTitle>
              <CardDescription>Latest logs filtered for your organization.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {[
                { action: "New event submitted", detail: "Summer Jazz Gala", time: "10m ago", status: "PENDING" },
                { action: "Payout requested", detail: "$12,400.00 to Bank", time: "1h ago", status: "WAITING" },
                { action: "Organizer added", detail: "Alice Freeman joined", time: "2h ago", status: "ACTIVE" },
                { action: "Event approved", detail: "Global Tech Summit", time: "Yesterday", status: "LIVE" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900">{item.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <Badge variant="outline" className="text-[8px] h-4 font-bold">{item.status}</Badge>
                    <span className="text-[10px] text-muted-foreground">{item.time}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-none shadow-sm bg-gradient-to-br from-slate-900 to-primary text-white">
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-5 w-5 text-accent fill-accent" />
                <CardTitle className="text-lg">Manager Intelligence</CardTitle>
              </div>
              <CardDescription className="text-blue-100/70">Strategic recommendations for your company.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-2">High Efficiency</h4>
                <p className="text-sm leading-relaxed">
                  Your top 3 events are reaching <span className="font-bold text-accent">90% capacity</span>. We recommend increasing the VIP ticket allocation for the "Summer Expo".
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">Organizer Support</h4>
                <p className="text-sm leading-relaxed italic">
                  Organizer "Music Hub" has 5 pending events. Speeding up your review could boost your company's Q3 revenue by 12%.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="secondary" className="w-full font-bold h-11" asChild>
                <Link href="/events/approval">
                  Go to Approval Queue
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
