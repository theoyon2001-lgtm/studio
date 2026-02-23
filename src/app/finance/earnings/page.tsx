
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs"
import { 
  TrendingUp, 
  CircleDollarSign, 
  Calendar, 
  ArrowUpRight, 
  BarChart3, 
  Wallet,
  Download,
  Filter,
  CheckCircle2,
  PieChart,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { useToast } from "@/hooks/use-toast"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const chartData = [
  { month: "Jan", revenue: 4500, commission: 450 },
  { month: "Feb", revenue: 5200, commission: 520 },
  { month: "Mar", revenue: 4800, commission: 480 },
  { month: "Apr", revenue: 6100, commission: 610 },
  { month: "May", revenue: 5900, commission: 590 },
  { month: "Jun", revenue: 7200, commission: 720 },
]

const eventEarnings = [
  { id: "1", name: "Tomorrowland 2024", organizer: "LiveNation", tickets: 1240, gross: "$124,500", commission: "$12,450", status: "Processed" },
  { id: "2", name: "Global Tech Summit", organizer: "TechConf", tickets: 450, gross: "$45,000", commission: "$4,500", status: "Processed" },
  { id: "3", name: "Indie Film Festival", organizer: "ArtHouse", tickets: 850, gross: "$34,000", commission: "$3,400", status: "Pending" },
  { id: "4", name: "Summer Food Expo", organizer: "Gourmet", tickets: 320, gross: "$12,800", commission: "$1,280", status: "Processed" },
]

export default function PlatformEarningsPage() {
  const { toast } = useToast()
  const [isAdjusting, setIsAdjusting] = useState(false)
  const [activePeriod, setActivePeriod] = useState("H1 2024")

  const handlePeriodChange = (period: string) => {
    setIsAdjusting(true)
    setTimeout(() => {
      setActivePeriod(period)
      setIsAdjusting(false)
      toast({
        title: "Period Adjusted",
        description: `Financial reports have been updated for ${period}.`,
        className: "bg-blue-50 border-blue-200 text-blue-900",
      })
    }, 800)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Platform Earnings</h1>
            <p className="text-muted-foreground">Track and analyze revenue, commissions, and performance reports.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export Financials
            </Button>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-10 px-6 shadow-lg shadow-accent/20">
                  {isAdjusting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Filter className="h-4 w-4 mr-2" />}
                  Adjust Period
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-2" align="end">
                <div className="grid gap-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-2">Select Reporting Window</p>
                  <Button variant="ghost" className="justify-start font-medium h-9 text-xs" onClick={() => handlePeriodChange("Last 7 Days")}>Last 7 Days</Button>
                  <Button variant="ghost" className="justify-start font-medium h-9 text-xs" onClick={() => handlePeriodChange("Last 30 Days")}>Last 30 Days</Button>
                  <Button variant="ghost" className="justify-start font-medium h-9 text-xs" onClick={() => handlePeriodChange("Last Quarter")}>Last Quarter</Button>
                  <Button variant="ghost" className="justify-start font-medium h-9 text-xs" onClick={() => handlePeriodChange("Year to Date")}>Year to Date</Button>
                  <Button variant="ghost" className="justify-start font-medium h-9 text-xs" onClick={() => handlePeriodChange("H1 2024")}>H1 2024 (Current)</Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gross Sales</div>
                <Wallet className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">$216,300</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +14.2% Growth
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Total Commission</div>
                <CircleDollarSign className="h-4 w-4 text-blue-200" />
              </div>
              <div className="text-2xl font-bold">$21,630</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Platform net revenue</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Event Value</div>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">$54,075</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Per 100 tickets sold</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fees Recovered</div>
                <PieChart className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">$3,420</div>
              <p className="text-[10px] text-slate-400 mt-1 italic">Processing fee offset</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Revenue Performance</CardTitle>
                  <CardDescription>Monthly visualization of platform growth.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white gap-1"><Calendar className="h-3 w-3"/> {activePeriod}</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ChartContainer config={{
                revenue: { label: "Gross Sales", color: "hsl(var(--primary))" },
                commission: { label: "Commission", color: "hsl(var(--accent))" }
              }} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="commission" fill="var(--color-commission)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Revenue Mix</CardTitle>
              <CardDescription>Distribution of earnings by category.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                {[
                  { name: "Music Festivals", value: 65, color: "bg-blue-500" },
                  { name: "Tech Summits", value: 20, color: "bg-emerald-500" },
                  { name: "Art Exhibitions", value: 10, color: "bg-orange-500" },
                  { name: "Others", value: 5, color: "bg-slate-400" },
                ].map((cat) => (
                  <div key={cat.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700">{cat.name}</span>
                      <span className="font-bold text-slate-900">{cat.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${cat.color}`} style={{ width: `${cat.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <Tabs defaultValue="events" className="w-full">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <TabsList className="bg-white border shadow-sm">
                  <TabsTrigger value="events" className="gap-2">
                    <BarChart3 className="h-4 w-4" /> Event-wise Earnings
                  </TabsTrigger>
                  <TabsTrigger value="yearly" className="gap-2">
                    <Calendar className="h-4 w-4" /> Yearly Summary
                  </TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 h-8">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> All Systems Reconciled
                  </Badge>
                </div>
              </div>

              <TabsContent value="events" className="p-0 mt-4">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead>Event Identity</TableHead>
                      <TableHead>Organizer</TableHead>
                      <TableHead>Tickets Sold</TableHead>
                      <TableHead>Gross Revenue</TableHead>
                      <TableHead>Platform Take</TableHead>
                      <TableHead className="text-right">Settlement</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eventEarnings.map((event) => (
                      <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-sm">{event.name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">ID: {event.id}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{event.organizer}</TableCell>
                        <TableCell className="font-medium text-sm">{event.tickets}</TableCell>
                        <TableCell className="text-sm font-semibold">{event.gross}</TableCell>
                        <TableCell>
                          <span className="font-bold text-primary text-sm">{event.commission}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant={event.status === "Processed" ? "default" : "secondary"} className={event.status === "Processed" ? "bg-emerald-500" : ""}>
                            {event.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="yearly" className="py-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="h-16 w-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">2024 Revenue Projections</h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto mt-2 italic">
                    Platform is currently tracking at 112% of annual commission goals. Year-over-year growth is projected to hit $1.2M in gross volume.
                  </p>
                  <Button variant="outline" className="mt-6">View Detailed Projections</Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>
    </DashboardShell>
  )
}
