
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Globe, 
  MapPin, 
  Laptop, 
  Smartphone, 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  Download, 
  Filter,
  Monitor,
  Clock,
  History,
  Info
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const ipLogData = [
  { 
    id: "IP-101", 
    ip: "192.168.1.45", 
    user: "Emma Wilson", 
    device: "Windows 11 / Chrome 120", 
    type: "Desktop",
    location: "New York, US", 
    coords: "40.7128° N, 74.0060° W",
    timestamp: "2 mins ago",
    status: "Secure"
  },
  { 
    id: "IP-102", 
    ip: "45.23.11.2", 
    user: "James Miller", 
    device: "iOS 17 / Safari", 
    type: "Mobile",
    location: "London, UK", 
    coords: "51.5074° N, 0.1278° W",
    timestamp: "15 mins ago",
    status: "Secure"
  },
  { 
    id: "IP-103", 
    ip: "103.2.3.1", 
    user: "Unknown (Guest)", 
    device: "Linux / Firefox", 
    type: "Desktop",
    location: "Berlin, DE", 
    coords: "52.5200° N, 13.4050° E",
    timestamp: "1 hour ago",
    status: "VPN Detected"
  },
  { 
    id: "IP-104", 
    ip: "172.16.0.5", 
    user: "Michael Ross", 
    device: "macOS / Safari", 
    type: "Desktop",
    location: "Toronto, CA", 
    coords: "43.6532° N, 79.3832° W",
    timestamp: "3 hours ago",
    status: "Secure"
  },
  { 
    id: "IP-105", 
    ip: "88.12.44.12", 
    user: "Sophia Chen", 
    device: "Android 14 / Chrome", 
    type: "Mobile",
    location: "Singapore, SG", 
    coords: "1.3521° N, 103.8198° E",
    timestamp: "5 hours ago",
    status: "Secure"
  }
]

export default function IPLogsPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")

  const handleExport = () => {
    const headers = ["IP", "User", "Device", "Location", "Timestamp", "Status"]
    const rows = filteredLogs.map(l => [l.ip, l.user, l.device, l.location, l.timestamp, l.status])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `network_audit_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    toast({ title: "Network Audit Exported", description: "CSV record of all network access points generated." })
  }

  const filteredLogs = ipLogData.filter(log => 
    log.ip.includes(searchTerm) || 
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">IP Logs</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 font-bold uppercase text-[10px] tracking-widest">
                Network Monitor
              </Badge>
              <p className="text-muted-foreground text-sm italic">
                Track: <span className="text-slate-900 font-bold">Login IP</span>, <span className="text-slate-900 font-bold">Device usage</span>, and <span className="text-slate-900 font-bold">Location data</span>.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Export Network Logs
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Unique IPs (24h)</div>
                <Globe className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">891</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> 98.2% Verified Safe
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">VPN / Proxy Access</div>
                <ShieldAlert className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">12</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Flagged for attention</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Most Active Region</div>
                <MapPin className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">North America</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">42% of total traffic</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Network Access Audit</CardTitle>
                <CardDescription>Comprehensive tracking of all user access points and device fingerprints.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search IP, user, or city..." 
                    className="pl-8 h-10 bg-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>Access Identity</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Device &amp; OS</TableHead>
                  <TableHead>Geographic Location</TableHead>
                  <TableHead>Activity Timing</TableHead>
                  <TableHead className="text-right">Security</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 text-sm">{log.user}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{log.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-mono">
                        {log.ip}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {log.type === 'Desktop' ? <Monitor className="h-3 w-3 text-slate-400" /> : <Smartphone className="h-3 w-3 text-slate-400" />}
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-slate-700">{log.device}</span>
                          <span className="text-[10px] text-muted-foreground italic">{log.type} Usage</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded">
                          <MapPin className="h-3 w-3" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-900">{log.location}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{log.coords}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {log.timestamp}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={log.status === "Secure" ? "default" : "secondary"} className={log.status === "Secure" ? "bg-emerald-500" : "bg-orange-100 text-orange-700 border-orange-200"}>
                        {log.status === "Secure" ? <ShieldCheck className="h-3 w-3 mr-1" /> : <ShieldAlert className="h-3 w-3 mr-1" />}
                        {log.status}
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
            <p className="text-[10px] text-muted-foreground leading-tight italic uppercase tracking-widest font-bold">
              Access logs are retained for 180 days. Location data is derived from IP geolocation databases and may vary by provider.
            </p>
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}
