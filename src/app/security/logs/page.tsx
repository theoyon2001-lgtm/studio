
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
  Search, 
  Filter, 
  CreditCard, 
  ShoppingCart, 
  Bot, 
  MapPin, 
  Info,
  ShieldAlert,
  Clock,
  History,
  Fingerprint
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

export default function FraudLogsPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCase, setSelectedCase] = useState<any>(null)

  const fraudLogs = [
    { 
      id: "FL-1024", 
      type: "Multiple Failed Payments", 
      user: "unknown_guest_882", 
      details: "12 failed attempts using 4 unique cards within 2 minutes.",
      severity: "Critical",
      timestamp: "12m ago",
      icon: CreditCard,
      ip: "45.23.11.2",
      fingerprint: "hash_xyz_789"
    },
    { 
      id: "FL-1025", 
      type: "Unusual Bulk Purchase", 
      user: "ticket_pro_99", 
      details: "Purchased 150 tickets for 'Tomorrowland' in a single transaction.",
      severity: "High",
      timestamp: "45m ago",
      icon: ShoppingCart,
      ip: "192.168.1.1",
      fingerprint: "hash_abc_123"
    },
    { 
      id: "FL-1026", 
      type: "Bot-like Behavior", 
      user: "45.23.11.2 (IP)", 
      details: "Navigation pattern matches automated scraper scripts. High request rate.",
      severity: "Medium",
      timestamp: "1h ago",
      icon: Bot,
      ip: "45.23.11.2",
      fingerprint: "hash_bot_99"
    },
    { 
      id: "FL-1027", 
      type: "Location Discrepancy", 
      user: "Emma Wilson", 
      details: "Login detected from Tokyo, JP. Previous session 10m ago from London, UK.",
      severity: "High",
      timestamp: "2h ago",
      icon: MapPin,
      ip: "88.12.44.12",
      fingerprint: "hash_user_44"
    }
  ]

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Critical": return <Badge variant="destructive" className="bg-rose-600 animate-pulse">Critical</Badge>
      case "High": return <Badge variant="destructive">High Risk</Badge>
      case "Medium": return <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-200">Medium</Badge>
      default: return <Badge variant="outline">Low</Badge>
    }
  }

  const handleAction = (action: string) => {
    toast({
      title: "Security Action Taken",
      description: `Action "${action}" has been applied to ${selectedCase.user}.`,
      className: action.includes('Block') ? "bg-rose-50 border-rose-200 text-rose-900" : "bg-emerald-50 border-emerald-200 text-emerald-900"
    })
    setSelectedCase(null)
  }

  const filteredLogs = fraudLogs.filter(log => 
    log.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.details.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Suspicious Activity Monitor</h1>
            <p className="text-muted-foreground">Detailed historical record of detected security patterns and system flags.</p>
          </div>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden mb-10">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Audit Trail</CardTitle>
                <CardDescription>Permanent records of potential fraudulent activities.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search logs..." 
                    className="pl-8 h-9 text-sm" 
                    value={searchTerm} 
                    onChange={e => setSearchTerm(e.target.value)} 
                  />
                </div>
                <Button variant="outline" size="sm" className="h-9 gap-2">
                  <Filter className="h-4 w-4" /> Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>Detection Type</TableHead>
                  <TableHead>Target Identity</TableHead>
                  <TableHead>Audit Detail</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Timing</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-slate-100 rounded text-slate-600">
                            <log.icon className="h-4 w-4" />
                          </div>
                          <span className="font-bold text-sm text-slate-900">{log.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs font-mono text-primary font-bold">{log.user}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-muted-foreground line-clamp-1 italic max-w-[250px]" title={log.details}>
                          {log.details}
                        </span>
                      </TableCell>
                      <TableCell>
                        {getSeverityBadge(log.severity)}
                      </TableCell>
                      <TableCell>
                        <span className="text-xs text-slate-500">{log.timestamp}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-blue-600 font-bold hover:bg-blue-50"
                          onClick={() => setSelectedCase(log)}
                        >
                          Investigate
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No matching records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
          <div className="p-4 bg-slate-50 border-t flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-primary">
              <Info className="h-4 w-4" />
            </div>
            <p className="text-[10px] text-muted-foreground leading-tight italic">
              <strong>Security Protocol:</strong> Suspicious activity is retained for 90 days. Failed payment thresholds are calculated per rolling hour. Bot patterns are updated daily via platform learning.
            </p>
          </div>
        </Card>

        {/* Investigate Dialog */}
        <Dialog open={!!selectedCase} onOpenChange={(o) => !o && setSelectedCase(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-rose-600">
                <ShieldAlert className="h-5 w-5" /> Threat Investigation
              </DialogTitle>
              <DialogDescription>
                Forensic breakdown for ID: {selectedCase?.id}
              </DialogDescription>
            </DialogHeader>
            {selectedCase && (
              <div className="space-y-6 pt-4">
                <div className="p-4 bg-slate-50 rounded-xl border space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Detection Type</span>
                    <span className="text-sm font-bold">{selectedCase.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Target Identity</span>
                    <span className="text-sm font-mono text-primary font-bold">{selectedCase.user}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Origin IP</span>
                    <code className="text-xs text-slate-600">{selectedCase.ip}</code>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                    <Fingerprint className="h-3 w-3" /> Hardware Fingerprint
                  </Label>
                  <code className="block p-3 bg-slate-900 text-blue-400 text-[10px] rounded-lg">
                    {selectedCase.fingerprint}
                  </code>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-400">Incident Narrative</Label>
                  <p className="text-sm leading-relaxed text-slate-700 bg-white p-4 rounded-xl border italic">
                    "{selectedCase.details}"
                  </p>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" className="flex-1" onClick={() => handleAction('Flag for Watchlist')}>
                    Flag for Watchlist
                  </Button>
                  <Button variant="destructive" className="flex-1" onClick={() => handleAction('Permanent Block')}>
                    Block Account
                  </Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardShell>
  )
}
