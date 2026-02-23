"use client"

import { useState, useEffect } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Ticket, 
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Download,
  Activity,
  Zap,
  CheckCircle2,
  Plus,
  MoreVertical
} from "lucide-react"
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell
} from "recharts"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useProfile } from "@/components/profile-provider"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const revenueData = [
  { name: "Jan", total: 45000 },
  { name: "Feb", total: 52000 },
  { name: "Mar", total: 48000 },
  { name: "Apr", total: 61000 },
  { name: "May", total: 59000 },
  { name: "Jun", total: 72000 },
  { name: "Jul", total: 85000 },
]

const categoryData = [
  { name: "Music", value: 45, color: "hsl(var(--primary))" },
  { name: "Tech", value: 25, color: "hsl(var(--accent))" },
  { name: "Sports", value: 20, color: "#10b981" },
  { name: "Other", value: 10, color: "#f59e0b" },
]

export default function Dashboard() {
  const { adminName, profileImage } = useProfile()
  const { toast } = useToast()
  const [greeting, setGreeting] = useState("Good morning")

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 12 && hour < 17) setGreeting("Good afternoon")
    else if (hour >= 17) setGreeting("Good evening")
  }, [])

  const stats = [
    {
      title: "Total Revenue",
      value: "$124,592.00",
      description: "+20.1% vs last month",
      icon: DollarSign,
      trend: "up",
      color: "text-blue-600",
      bg: "bg-blue-50",
      accent: "from-blue-500/20 to-transparent"
    },
    {
      title: "Active Events",
      value: "142",
      description: "+12 since yesterday",
      icon: Calendar,
      trend: "up",
      color: "text-orange-600",
      bg: "bg-orange-50",
      accent: "from-orange-500/20 to-transparent"
    },
    {
      title: "Today's Sales",
      value: "$12,302",
      description: "+4.5% vs yesterday",
      icon: Ticket,
      trend: "up",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      accent: "from-emerald-500/20 to-transparent"
    },
    {
      title: "System Load",
      value: "24%",
      description: "Normal operations",
      icon: Activity,
      trend: "stable",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      accent: "from-indigo-500/20 to-transparent"
    }
  ]

  const handleExport = () => {
    const headers = ["User", "Action", "Event", "Time"]
    const data = [
      ["Emma Wilson", "purchased 4 VIP tickets", "Tomorrowland 2024", "2m ago"],
      ["LiveNation Global", "published a new event", "Summer Jazz Night", "15m ago"],
      ["Michael Ross", "refund requested ($450)", "Tech Summit", "1h ago"],
      ["System", "automatically approved event", "Local Meetup #4", "2h ago"],
    ]
    
    const csvContent = [
      headers.join(","),
      ...data.map(row => row.join(","))
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", "ticketflow_dashboard_activity.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast({
      title: "Export Successful",
      description: "Your dashboard activity data has been downloaded.",
    })
  }

  return (
    <DashboardShell>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="flex flex-col gap-6 md:gap-8 max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="h-16 w-16 md:h-20 md:w-20 rounded-full p-1 bg-gradient-to-tr from-primary to-accent shadow-xl shrink-0">
              <Avatar className="h-full w-full border-2 border-white">
                <AvatarImage src={profileImage} alt={adminName} className="object-cover" />
                <AvatarFallback className="bg-primary text-white font-bold text-xl">{adminName.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <h1 className="text-2xl md:text-4xl font-black tracking-tight flex flex-wrap items-center gap-x-3">
                <span className="text-slate-500 font-medium">{greeting},</span>
                <span className="bg-gradient-to-r from-primary via-purple-600 to-accent bg-clip-text text-transparent drop-shadow-sm">
                  {adminName}
                </span>
              </h1>
              <p className="text-muted-foreground text-xs md:text-sm mt-1 font-medium italic">Monitor platform growth and handle critical operations.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Button 
              variant="outline" 
              className="flex-1 md:flex-none rounded-xl h-10 px-5 border-slate-200 bg-white hover:bg-slate-50 font-bold text-slate-600"
              onClick={handleExport}
            >
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
            <Button asChild className="flex-1 md:flex-none rounded-xl h-10 px-6 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20">
              <Link href="/events/create">
                <Plus className="h-4 w-4 mr-2" /> Create Event
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
          {stats.map((stat) => (
            <Card key={stat.title} className="overflow-hidden border-none shadow-sm transition-all hover:shadow-md group relative">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{stat.title}</CardTitle>
                <div className={cn(stat.bg, stat.color, "p-2 rounded-lg shadow-sm")}>
                  <stat.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />
                  ) : stat.trend === "down" ? (
                    <ArrowDownRight className="h-3 w-3 text-rose-500 mr-1" />
                  ) : null}
                  <p className="text-[10px] md:text-xs text-muted-foreground truncate">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-7 relative z-10">
          <Card className="lg:col-span-4 border-none shadow-sm overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between py-4">
              <div>
                <CardTitle className="text-lg">Revenue Performance</CardTitle>
                <CardDescription className="hidden sm:block">Monthly ticket volume and earnings trends.</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">LIVE DATA</Badge>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }} />
                    <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm bg-white/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Sales by Category</CardTitle>
              <CardDescription>Revenue distribution per sector.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 flex flex-col items-center">
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full space-y-2 mt-4 px-4">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-600 font-medium">{item.name}</span>
                    </div>
                    <span className="font-bold text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-5 mb-10 relative z-10">
          <Card className="lg:col-span-3 border-none shadow-sm bg-white/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 py-4">
              <div>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription className="hidden sm:block">Latest platform operations.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary font-bold">View Audit Logs</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100 overflow-x-auto">
                {[
                  { user: "Emma Wilson", action: "purchased 4 VIP tickets", event: "Tomorrowland 2024", time: "2m ago", color: "bg-blue-100 text-blue-600", initial: "EW" },
                  { user: "LiveNation Global", action: "published event", event: "Summer Jazz Night", time: "15m ago", color: "bg-orange-100 text-orange-600", initial: "LN" },
                  { user: "Michael Ross", action: "refund requested", event: "Tech Summit", time: "1h ago", color: "bg-rose-100 text-rose-600", initial: "MR" },
                  { user: "System", action: "auto-approved", event: "Local Meetup #4", time: "2h ago", color: "bg-emerald-100 text-emerald-600", initial: "SY" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50/50 transition-colors min-w-[400px]">
                    <Avatar className={cn("h-10 w-10 border border-white shadow-sm", item.color)}>
                      <AvatarFallback className="font-bold text-xs">{item.initial}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-bold text-slate-900">{item.user}</span>
                        <span className="text-slate-500 mx-1">{item.action}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5 truncate">
                        <Calendar className="h-3 w-3 text-primary" /> {item.event} • {item.time}
                      </p>
                    </div>
                    <MoreVertical className="h-4 w-4 text-slate-300 hidden sm:block shrink-0" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-none shadow-sm bg-primary text-white overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/20 rounded-full blur-2xl group-hover:bg-accent/30 transition-all duration-500" />
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-5 w-5 text-amber-400 fill-amber-400" />
                <CardTitle className="text-lg">Intelligence Insights</CardTitle>
              </div>
              <CardDescription className="text-blue-100/70">Synthesized strategy based on live data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2 flex items-center gap-2">
                  <TrendingUp className="h-3 w-3" /> High Potential
                </h4>
                <p className="text-sm leading-relaxed">
                  "Tomorrowland 2024" is trending at <span className="font-bold text-amber-400">98% velocity</span>. Consider opening additional waitlist slots.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2 flex items-center gap-2">
                  <Zap className="h-3 w-3" /> Optimization
                </h4>
                <p className="text-sm leading-relaxed italic">
                  Marketing conversion for "Tech Summit" peaked. Automated retargeting for the 'New Leads' segment is recommended.
                </p>
              </div>
            </CardContent>
            <CardFooter className="relative z-10">
              <Button variant="secondary" className="w-full font-bold h-11 bg-white hover:bg-white/90 text-primary shadow-lg">
                Run Strategic Audit
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
