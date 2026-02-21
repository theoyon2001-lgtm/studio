"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  ShieldAlert,
  LogIn,
  ShoppingCart,
  RotateCcw,
  Globe,
  Filter,
  Download,
  AlertTriangle,
  CheckCircle2,
  Clock,
  History
} from "lucide-react"

export default function CustomerLogsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const logs = {
    logins: [
      { id: "L-1", user: "Emma Wilson", ip: "192.168.1.45", device: "Chrome / Windows", time: "2m ago", status: "Success" },
      { id: "L-2", user: "James Miller", ip: "45.23.11.2", device: "Safari / iPhone", time: "15m ago", status: "Success" },
      { id: "L-3", user: "Unknown", ip: "103.2.3.1", device: "Firefox / Linux", time: "1h ago", status: "Failed Attempt" },
    ],
    purchases: [
      { id: "P-1", user: "Michael Ross", event: "Tomorrowland 2024", amount: "$450.00", ip: "192.168.1.102", time: "10m ago" },
      { id: "P-2", user: "Olivia Brown", event: "Summer Food Expo", amount: "$120.00", ip: "172.16.0.5", time: "45m ago" },
    ],
    refunds: [
      { id: "R-1", user: "David Kim", event: "Global Tech Summit", reason: "Scheduling conflict", amount: "$250.00", status: "Pending", time: "3h ago" },
    ],
    ipTracking: [
      { ip: "45.23.11.2", users: 1, ticketsPurchased: 52, location: "London, UK", risk: "High" },
      { ip: "192.168.1.45", users: 3, ticketsPurchased: 4, location: "New York, US", risk: "Low" },
      { ip: "103.2.3.1", users: 1, ticketsPurchased: 1, location: "Berlin, DE", risk: "Medium" },
    ]
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Customer Activity Logs</h1>
            <p className="text-muted-foreground">Comprehensive tracking of all user actions and system security events.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export System Logs
          </Button>
        </div>

        {/* Security Alert Banner */}
        <Card className="border-none shadow-md bg-rose-50 border-l-4 border-l-rose-500 overflow-hidden">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
              <ShieldAlert className="h-6 w-6 text-rose-600 animate-pulse" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-rose-900 flex items-center gap-2">
                Fraud Alert Triggered
                <Badge variant="destructive" className="h-5 text-[10px]">Critical</Badge>
              </h3>
              <p className="text-sm text-rose-700 leading-tight mt-1">
                Security Use Case Detected: <strong>52 tickets</strong> purchased from a single IP address (45.23.11.2) within 15 minutes.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="destructive">Block IP</Button>
              <Button size="sm" variant="outline" className="bg-white">Investigate</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Logins (24h)</div>
                <LogIn className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">1,242</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> 98.2% Success Rate
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Purchase Events</div>
                <ShoppingCart className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">452</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Avg. $84.20 per order</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Refund Requests</div>
                <RotateCcw className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">12</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium flex items-center gap-1">
                <Clock className="h-3 w-3" /> 3 pending review
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Unique IPs</div>
                <Globe className="h-4 w-4 text-purple-500" />
              </div>
              <div className="text-2xl font-bold">891</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Global traffic monitoring</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="logins" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <TabsList className="bg-white border shadow-sm h-11 p-1">
              <TabsTrigger value="logins" className="gap-2 px-4"><LogIn className="h-4 w-4" /> Login History</TabsTrigger>
              <TabsTrigger value="purchases" className="gap-2 px-4"><ShoppingCart className="h-4 w-4" /> Purchases</TabsTrigger>
              <TabsTrigger value="refunds" className="gap-2 px-4"><RotateCcw className="h-4 w-4" /> Refunds</TabsTrigger>
              <TabsTrigger value="ips" className="gap-2 px-4"><ShieldAlert className="h-4 w-4" /> IP Security</TabsTrigger>
            </TabsList>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search logs..." 
                className="pl-8 h-10 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <TabsContent value="logins">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead>User Identity</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Device / OS</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.logins.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-bold">{log.user}</TableCell>
                        <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                        <TableCell className="text-sm text-slate-600">{log.device}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{log.time}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={log.status === "Success" ? "secondary" : "destructive"}>
                            {log.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="purchases">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.purchases.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-bold">{log.user}</TableCell>
                        <TableCell className="text-sm">{log.event}</TableCell>
                        <TableCell className="font-bold text-primary">{log.amount}</TableCell>
                        <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                        <TableCell className="text-right text-sm text-muted-foreground">{log.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="refunds">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Refund Value</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.refunds.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-bold">{log.user}</TableCell>
                        <TableCell className="text-sm italic text-slate-600">{log.reason}</TableCell>
                        <TableCell className="font-bold text-rose-600">-{log.amount}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-sm text-muted-foreground">{log.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ips">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="bg-slate-50/50 border-b">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-rose-500" />
                  <CardTitle className="text-lg">Network Security Monitor</CardTitle>
                </div>
                <CardDescription>Tracing transaction density per IP address to detect bot activity and bulk purchasing.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Active Users</TableHead>
                      <TableHead>Tickets Purchased</TableHead>
                      <TableHead>Geo Location</TableHead>
                      <TableHead className="text-right">Risk Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.ipTracking.map((log) => (
                      <TableRow key={log.ip} className={log.risk === "High" ? "bg-rose-50/50" : ""}>
                        <TableCell className="font-mono font-bold">{log.ip}</TableCell>
                        <TableCell>{log.users}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={log.ticketsPurchased >= 50 ? "text-rose-600 font-bold" : ""}>
                              {log.ticketsPurchased}
                            </span>
                            {log.ticketsPurchased >= 50 && <AlertTriangle className="h-3 w-3 text-rose-600" />}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm flex items-center gap-1">
                          <Globe className="h-3 w-3 text-slate-400" /> {log.location}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge className={
                            log.risk === "High" ? "bg-rose-600" :
                            log.risk === "Medium" ? "bg-orange-500" : "bg-emerald-500"
                          }>
                            {log.risk}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
