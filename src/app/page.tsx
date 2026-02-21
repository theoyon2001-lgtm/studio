
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign, 
  Ticket, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$124,592.00",
      description: "+20.1% from last month",
      icon: DollarSign,
      trend: "up",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Active Events",
      value: "142",
      description: "+12 since yesterday",
      icon: Calendar,
      trend: "up",
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    {
      title: "Today's Sales",
      value: "$12,302",
      description: "+4.5% from same time yesterday",
      icon: Ticket,
      trend: "up",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "System Alerts",
      value: "3",
      description: "2 critical issues reported",
      icon: AlertCircle,
      trend: "down",
      color: "text-rose-600",
      bg: "bg-rose-50"
    }
  ]

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Platform Overview</h1>
          <p className="text-muted-foreground">Welcome back, Super Admin. Here's what's happening today.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="overflow-hidden border-none shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                  <stat.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-rose-500 mr-1" />
                  )}
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Visual breakdown of earnings across all event categories.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center bg-slate-50 rounded-md mx-6 mb-6">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-20" />
                <p>Chart Visualization placeholder</p>
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-3 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest platform-wide operations.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {[
                  { user: "Sarah Johnson", action: "purchased 2 tickets", event: "Rock Fest 2024", time: "2m ago" },
                  { user: "Global Events Co.", action: "added a new event", event: "Tech Summit", time: "15m ago" },
                  { user: "Mike Peters", action: "requested a refund", event: "Yoga Workshop", time: "1h ago" },
                  { user: "System", action: "automatically approved", event: "Local Meetup", time: "2h ago" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        <span className="text-primary font-bold">{item.user}</span> {item.action}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.event} • {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
