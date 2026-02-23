
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  History, 
  User, 
  Search, 
  Download, 
  Filter, 
  ShieldCheck, 
  AlertCircle, 
  Edit3, 
  CheckCircle2, 
  Percent, 
  FileText,
  Clock,
  ExternalLink,
  Info,
  Globe,
  Database
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"

const auditLogs = [
  {
    id: "AUD-9921",
    admin: "Super Admin",
    action: "Event Edited",
    entity: "Tomorrowland 2024",
    entityId: "482910",
    details: "Updated seat capacity from 195k to 200k.",
    timestamp: "10 mins ago",
    ip: "192.168.1.45",
    type: "update"
  },
  {
    id: "AUD-9920",
    admin: "Admin-02",
    action: "Payout Approved",
    entity: "LiveNation Global",
    entityId: "PO-1001",
    details: "Authorized fund release of $42,500.00.",
    timestamp: "1 hour ago",
    ip: "45.23.11.2",
    type: "financial"
  },
  {
    id: "AUD-9919",
    admin: "Super Admin",
    action: "Commission Strategy Changed",
    entity: "Global Rules",
    entityId: "SYS-001",
    details: "Modified default commission rate from 8% to 10%.",
    timestamp: "3 hours ago",
    ip: "192.168.1.45",
    type: "config"
  },
  {
    id: "AUD-9918",
    admin: "Admin-04",
    action: "User Blocked",
    entity: "unknown_guest_882",
    entityId: "UID-882",
    details: "Manual block due to suspicious payment patterns.",
    timestamp: "Yesterday",
    ip: "172.16.0.5",
    type: "security"
  },
  {
    id: "AUD-9917",
    admin: "Super Admin",
    action: "Refund Overridden",
    entity: "Sarah Jenkins",
    entityId: "REF-501",
    details: "Approved refund despite 48h policy expiration.",
    timestamp: "Yesterday",
    ip: "192.168.1.45",
    type: "financial"
  }
]

export default function AdministrativeAuditLogs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLog, setSelectedLog] = useState<typeof auditLogs[0] | null>(null)

  const filteredLogs = auditLogs.filter(log => 
    log.admin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "financial": return <Badge className="bg-emerald-50">Financial</Badge>
      case "security": return <Badge variant="destructive">Security</Badge>
      case "config": return <Badge className="bg-blue-500">Configuration</Badge>
      case "update": return <Badge variant="secondary">Content Edit</Badge>
      default: return <Badge variant="outline">General</Badge>
    }
  }

  const handleExport = () => {
    const headers = ["ID", "Admin", "Action", "Entity", "IP", "Timestamp"]
    const rows = filteredLogs.map(l => [l.id, l.admin, l.action, l.entity, l.ip, l.timestamp])
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `audit_logs_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Audit Logs</h1>
            <p className="text-muted-foreground text-sm italic mt-1">
              Track admin-level actions: <span className="font-bold text-slate-900">Who edited events</span>, <span className="font-bold text-slate-900">Who approved payouts</span>, and <span className="font-bold text-slate-900">Who changed commission rules</span>.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" /> Export Full Audit
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Actions (30d)</div>
                <History className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">Logged by platform staff</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Critical Changes</div>
                <AlertCircle className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">42</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Financial & Config level edits</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Admins</div>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">14</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold">Authorized session access</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">System Integrity Audit</CardTitle>
                <CardDescription>Immutable record of all high-privilege operations performed on the TicketFlow platform.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search logs..." 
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
                  <TableHead>Administrator</TableHead>
                  <TableHead>Action Performed</TableHead>
                  <TableHead>Target Entity</TableHead>
                  <TableHead>Change Detail</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead className="text-right">Reference</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded">
                          <User className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{log.admin}</span>
                          <code className="text-[10px] text-muted-foreground font-mono">{log.ip}</code>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-700">{log.action}</span>
                        {getTypeBadge(log.type)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-primary">{log.entity}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-mono">ID: {log.entityId}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-slate-600 italic line-clamp-2 max-w-[200px]" title={log.details}>
                        {log.details}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {log.timestamp}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{log.id}</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 gap-1 text-primary hover:bg-primary/5"
                          onClick={() => setSelectedLog(log)}
                        >
                          <ExternalLink className="h-3 w-3" /> Details
                        </Button>
                      </div>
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
              Audit logs are write-only records and cannot be modified or deleted. Data is retained indefinitely for compliance and fraud investigation purposes.
            </p>
          </div>
        </Card>

        {/* Audit Details Dialog */}
        <Dialog open={!!selectedLog} onOpenChange={(o) => !o && setSelectedLog(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" /> Security Entry Audit
              </DialogTitle>
              <DialogDescription>
                System forensics for Transaction ID: {selectedLog?.id}
              </DialogDescription>
            </DialogHeader>
            {selectedLog && (
              <div className="space-y-6 pt-4">
                <div className="p-4 bg-slate-900 rounded-xl text-white space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Administrator</span>
                    <span className="text-sm font-bold text-accent">{selectedLog.admin}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Origin IP</span>
                    <code className="text-xs text-blue-400">{selectedLog.ip}</code>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Event Entity</span>
                    <span className="text-sm">{selectedLog.entity}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-400">Technical Trace Detail</Label>
                  <div className="bg-slate-50 p-4 rounded-xl border font-mono text-xs text-slate-700 leading-relaxed overflow-auto">
                    {`Operation: ${selectedLog.action}\nTarget ID: ${selectedLog.entityId}\nDetail: ${selectedLog.details}\nTraceability: Verified Immutable`}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                  <Globe className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-blue-700 leading-tight">
                    This log entry has been signed with the platform's hardware security module (HSM) and cryptographically linked to the preceding entry.
                  </p>
                </div>

                <DialogFooter>
                  <Button className="w-full" onClick={() => setSelectedLog(null)}>Close Audit View</Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardShell>
  )
}
