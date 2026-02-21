"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Bell, 
  Send, 
  Smartphone, 
  History, 
  TrendingUp, 
  Users, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Zap,
  Info
} from "lucide-react"

export default function PushNotificationsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const [history, setHistory] = useState([
    { id: "PN-101", type: "Reminder", event: "Tomorrowland 2024", audience: "All Attendees", sentAt: "2h ago", status: "Delivered", ctr: "12.4%" },
    { id: "PN-102", type: "Price Drop", event: "Global Tech Summit", audience: "Watchlist Users", sentAt: "5h ago", status: "Delivered", ctr: "8.2%" },
    { id: "PN-103", type: "Closing Soon", event: "Indie Film Fest", audience: "Interested Segment", sentAt: "Yesterday", status: "Delivered", ctr: "15.7%" },
  ])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      const newAlert = {
        id: `PN-${Math.floor(100 + Math.random() * 900)}`,
        type: "Manual Alert",
        event: "Multiple Events",
        audience: "Target Segment",
        sentAt: "Just now",
        status: "Delivered",
        ctr: "0.0%"
      }
      setHistory([newAlert, ...history])
      setMessage("")
      toast({
        title: "Alert Dispatched",
        description: "Push notification has been sent to the target audience.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1500)
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'Reminder': return <Calendar className="h-4 w-4" />
      case 'Price Drop': return <Zap className="h-4 w-4" />
      case 'Closing Soon': return <Clock className="h-4 w-4" />
      default: return <Bell className="h-4 w-4" />
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Push Notifications</h1>
            <p className="text-muted-foreground text-sm">Send real-time alerts to user devices for reminders, price changes, and deadlines.</p>
          </div>
          <div className="p-3 bg-accent/10 rounded-2xl">
            <Bell className="h-8 w-8 text-accent fill-accent" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alerts Sent (30d)</div>
                <Send className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">1,242</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> 99.9% Delivery Rate
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Open Rate</div>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">14.2%</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Industry Avg: 10%</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Active Subscribers</div>
                <Smartphone className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">42.5k</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Unique device tokens</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Opt-out Rate</div>
                <AlertTriangle className="h-4 w-4 text-rose-500" />
              </div>
              <div className="text-2xl font-bold">0.8%</div>
              <p className="text-[10px] text-rose-600 mt-1 font-medium italic">Past 7 days</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2 border-none shadow-sm h-fit">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Draft New Alert</CardTitle>
              <CardDescription>Compose a real-time notification for mobile users.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSend} className="space-y-4">
                <div className="space-y-2">
                  <Label>Alert Category</Label>
                  <Select defaultValue="reminder">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reminder">Upcoming Event Reminder</SelectItem>
                      <SelectItem value="price">Price Drop Alert</SelectItem>
                      <SelectItem value="closing">Registration Closing Soon</SelectItem>
                      <SelectItem value="system">System Announcement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Target Segment</Label>
                  <Select defaultValue="attendees">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="attendees">Current Attendees</SelectItem>
                      <SelectItem value="waitlist">Waitlist Users</SelectItem>
                      <SelectItem value="leads">Interested Leads</SelectItem>
                      <SelectItem value="all">All Platform Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Notification Title</Label>
                  <Input placeholder="e.g. Tomorrowland Update" required />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Message Content</Label>
                    <span className="text-[10px] text-muted-foreground">{message.length}/160</span>
                  </div>
                  <Textarea 
                    placeholder="Brief, impactful alert text..." 
                    className="h-24 resize-none" 
                    maxLength={160}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" disabled={loading} className="w-full h-11 bg-accent hover:bg-accent/90 text-white font-bold gap-2">
                  {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Dispatch Now
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="border-b bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Recent Broadcast History</CardTitle>
                  <CardDescription>Review performance of lately dispatched alerts.</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="gap-2 text-primary font-bold">
                  <History className="h-4 w-4" /> Full Archive
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead>Type & Event</TableHead>
                    <TableHead>Target Audience</TableHead>
                    <TableHead>Timing</TableHead>
                    <TableHead>CTR</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((item) => (
                    <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            {getAlertIcon(item.type)}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-sm">{item.type}</span>
                            <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">{item.event}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs font-medium text-slate-600">{item.audience}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-muted-foreground italic">{item.sentAt}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 font-bold text-emerald-600 text-xs">
                          <TrendingUp className="h-3 w-3" /> {item.ctr}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[10px] h-5">
                          {item.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <div className="p-4 bg-slate-50 border-t flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm text-primary">
                <Info className="h-4 w-4" />
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight italic">
                <strong>Best Practice:</strong> Keep messages under 120 characters for optimal display on lock screens. Avoid sending more than 2 alerts per week to the same segment.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
