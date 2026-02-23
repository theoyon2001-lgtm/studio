
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Users, 
  Ticket, 
  RotateCcw, 
  Star, 
  TrendingUp, 
  Download, 
  Filter,
  Search,
  ExternalLink,
  CalendarDays,
  ShieldCheck
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"

const organizerData = [
  {
    id: "ORG-001",
    name: "LiveNation Global",
    events: 42,
    sales: "124,500",
    revenue: "$5.2M",
    refundRatio: 1.2,
    rating: 4.9,
    status: "Elite",
    avatar: "https://picsum.photos/seed/org1/100/100"
  },
  {
    id: "ORG-002",
    name: "TechConf SF",
    events: 12,
    sales: "8,400",
    revenue: "$840k",
    refundRatio: 0.8,
    rating: 4.7,
    status: "Verified",
    avatar: "https://picsum.photos/seed/org2/100/100"
  },
  {
    id: "ORG-003",
    name: "ArtHouse Collective",
    events: 28,
    sales: "15,200",
    revenue: "$1.1M",
    refundRatio: 3.5,
    rating: 4.2,
    status: "Verified",
    avatar: "https://picsum.photos/seed/org3/100/100"
  },
  {
    id: "ORG-004",
    name: "Gourmet Group",
    events: 15,
    sales: "4,200",
    revenue: "$210k",
    refundRatio: 2.1,
    rating: 4.5,
    status: "Active",
    avatar: "https://picsum.photos/seed/org4/100/100"
  },
  {
    id: "ORG-005",
    name: "Underground Sounds",
    events: 8,
    sales: "2,100",
    revenue: "$84k",
    refundRatio: 5.4,
    rating: 3.8,
    status: "Under Review",
    avatar: "https://picsum.photos/seed/org5/100/100"
  }
]

export default function OrganizerPerformancePage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")

  const handleExport = () => {
    const headers = ["ID", "Name", "Events", "Sales", "Revenue", "Rating"]
    const rows = filteredOrganizers.map(o => [o.id, o.name, o.events, o.sales, o.revenue, o.rating])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `organizer_performance_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    toast({ title: "Performance Data Exported", description: "CSV list of all organizer rankings generated." })
  }

  const filteredOrganizers = organizerData.filter(org => 
    org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    org.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Organizer Performance</h1>
            <p className="text-muted-foreground">Monitor event organizer activity, sales volume, and service quality ratings.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Performance Export
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Events Created</div>
                <CalendarDays className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +8.4% this quarter
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Ticket Sales</div>
                <Ticket className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">452.8k</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Aggregated platform volume</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Refund Ratio</div>
                <RotateCcw className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">2.1%</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium italic">Industry benchmark: 3.5%</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Avg. Rating</div>
                <Star className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">4.8 / 5.0</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Across 142 organizers</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Organizer Rankings</CardTitle>
                <CardDescription>Performance scorecard based on sales and customer satisfaction.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search organizer..." 
                    className="pl-8 h-9 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm" className="gap-2 h-9">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>Organizer Identity</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead>Ticket Sales</TableHead>
                  <TableHead>Refund Ratio</TableHead>
                  <TableHead>Performance Rating</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrganizers.map((org) => (
                  <TableRow key={org.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-slate-200">
                          <AvatarImage src={org.avatar} alt={org.name} />
                          <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-slate-900 truncate">{org.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">ID: {org.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-primary">{org.events} Events</span>
                        <span className="text-[10px] text-muted-foreground italic">Lifetime activity</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold">{org.sales} Sold</span>
                        <span className="text-[10px] text-emerald-600 font-bold">{org.revenue}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 w-24">
                        <span className={`text-xs font-bold ${org.refundRatio > 4 ? 'text-rose-600' : 'text-slate-700'}`}>
                          {org.refundRatio}%
                        </span>
                        <Progress 
                          value={org.refundRatio * 10} 
                          className="h-1.5 bg-slate-100" 
                          variant={org.refundRatio > 4 ? "destructive" : "default"}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-accent fill-accent" />
                          <span className="text-sm font-bold">{org.rating}</span>
                        </div>
                        <Badge variant="outline" className={`text-[10px] uppercase h-5 font-bold ${
                          org.status === 'Elite' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                          org.status === 'Under Review' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                          'bg-slate-50 text-slate-700 border-slate-200'
                        }`}>
                          {org.status}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="gap-2 text-primary font-bold hover:bg-primary/5">
                        <ExternalLink className="h-4 w-4" /> Full Audit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-start gap-4 mb-10">
          <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600 shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900">Performance Monitoring Policy</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Organizer performance is calculated based on successful event completion rates, ticket fulfillment speed, and customer refund request ratios. Organizers falling below a <strong>3.5 rating</strong> or exceeding a <strong>5% refund ratio</strong> are automatically flagged for manual administrative review.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
