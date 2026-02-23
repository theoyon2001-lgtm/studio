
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
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  Filter,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Clock,
  Undo2,
  Gavel,
  ShieldAlert,
  Calendar,
  User,
  Ticket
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

interface RefundRequest {
  id: string
  customer: string
  event: string
  amount: string
  reason: string
  requestedAt: string
  status: "Pending" | "Overridden" | "Rejected"
  systemRuleMatch: boolean
}

export default function RefundOverridePage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(null)
  const [requests, setRequests] = useState<RefundRequest[]>([
    {
      id: "REF-501",
      customer: "Sarah Jenkins",
      event: "Tomorrowland 2024",
      amount: "$450.00",
      reason: "Medical emergency - doctor's note provided",
      requestedAt: "Oct 24, 2023, 10:30 AM",
      status: "Pending",
      systemRuleMatch: false // Outside 48h window
    },
    {
      id: "REF-502",
      customer: "Marcus Aurelius",
      event: "Global Tech Summit",
      amount: "$120.00",
      reason: "Flight cancelled",
      requestedAt: "Oct 24, 2023, 11:15 AM",
      status: "Pending",
      systemRuleMatch: false // No-refund category
    },
    {
      id: "REF-503",
      customer: "Elena Gilbert",
      event: "Indie Film Festival",
      amount: "$85.00",
      reason: "Accidental double purchase",
      requestedAt: "Oct 23, 2023, 09:00 PM",
      status: "Overridden",
      systemRuleMatch: true
    }
  ])

  const handleAction = (id: string, newStatus: RefundRequest["status"], message: string) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: newStatus } : req))
    setSelectedRefund(null)
    toast({
      title: `Refund ${newStatus}`,
      description: message,
      variant: newStatus === "Rejected" ? "destructive" : "default",
      className: newStatus === "Overridden" ? "bg-emerald-50 border-emerald-200 text-emerald-900" : ""
    })
  }

  const getStatusBadge = (status: RefundRequest["status"]) => {
    switch (status) {
      case "Pending":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200"><Clock className="h-3 w-3 mr-1" /> System Pending</Badge>
      case "Overridden":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600"><CheckCircle2 className="h-3 w-3 mr-1" /> Approved (Override)</Badge>
      case "Rejected":
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" /> Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredRequests = requests.filter(req =>
    req.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-rose-50 rounded-xl">
                <Undo2 className="h-6 w-6 text-rose-600" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Refund Override</h1>
            </div>
            <p className="text-muted-foreground text-sm">Manually adjudicate refund requests that bypass standard automated system policies.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Awaiting Decision</div>
                <Gavel className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{requests.filter(r => r.status === "Pending").length} Requests</div>
              <p className="text-[10px] text-muted-foreground mt-1">Requiring manual review</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-emerald-50 border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Manual Approvals</div>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold text-emerald-900">$1,240.00</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-medium">Overridden this month</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Policy Conflict Rate</div>
                <ShieldAlert className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">12.4%</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Requests vs System Rules</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Manual Adjudication Queue</CardTitle>
                <CardDescription>Grant or deny refunds even if they conflict with automated logic.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search customer or ID..." 
                    className="pl-8 h-10 bg-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="h-10">
                  <Filter className="h-4 w-4 mr-2" /> Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>Reference & Date</TableHead>
                  <TableHead>Customer & Event</TableHead>
                  <TableHead>Amount & Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.length > 0 ? (
                  filteredRequests.map((req) => (
                    <TableRow key={req.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{req.id}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">{req.requestedAt}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm text-slate-900">{req.customer}</span>
                          <span className="text-[10px] text-primary font-bold">{req.event}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col max-w-[250px]">
                          <span className="font-bold text-slate-900">{req.amount}</span>
                          <span className="text-[10px] text-muted-foreground line-clamp-1 italic truncate" title={req.reason}>
                            {req.reason}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {getStatusBadge(req.status)}
                          {!req.systemRuleMatch && req.status === "Pending" && (
                            <div className="flex items-center gap-1 text-[10px] text-rose-600 font-bold">
                              <AlertTriangle className="h-3 w-3" /> System: Blocked
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 gap-1 text-slate-400 hover:text-primary"
                            onClick={() => setSelectedRefund(req)}
                          >
                            <FileText className="h-4 w-4" /> View Details
                          </Button>
                          {req.status === "Pending" && (
                            <>
                              <Button 
                                size="sm" 
                                className="h-8 bg-emerald-600 hover:bg-emerald-700 text-white gap-1"
                                onClick={() => handleAction(req.id, "Overridden", "System rules bypassed. Refund has been manually authorized.")}
                              >
                                <RotateCcw className="h-3 w-3" /> Override
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No refund requests matching your criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Details Dialog */}
        <Dialog open={!!selectedRefund} onOpenChange={(o) => !o && setSelectedRefund(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" /> Refund Case Review
              </DialogTitle>
              <DialogDescription>
                Detailed audit information for Refund #{selectedRefund?.id}.
              </DialogDescription>
            </DialogHeader>
            {selectedRefund && (
              <div className="space-y-6 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Customer</p>
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-primary" />
                      <p className="text-sm font-bold text-slate-900">{selectedRefund.customer}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Event</p>
                    <div className="flex items-center gap-2">
                      <Ticket className="h-3.5 w-3.5 text-primary" />
                      <p className="text-sm font-bold text-slate-900">{selectedRefund.event}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Refund Amount:</span>
                    <span className="text-lg font-black text-slate-900">{selectedRefund.amount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Requested On:</span>
                    <span className="text-xs font-medium">{selectedRefund.requestedAt}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase text-slate-400">Statement of Reason</Label>
                  <p className="text-sm italic text-slate-700 bg-white p-4 rounded-xl border leading-relaxed">
                    "{selectedRefund.reason}"
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-orange-900">Policy Conflict Detected</p>
                    <p className="text-[10px] text-orange-700 leading-tight">
                      This request was automatically blocked by the platform because it fell outside the allowed 48-hour cancellation window.
                    </p>
                  </div>
                </div>

                {selectedRefund.status === "Pending" && (
                  <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" className="flex-1" onClick={() => handleAction(selectedRefund.id, "Rejected", "Refund request denied.")}>
                      Deny Request
                    </Button>
                    <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700" onClick={() => handleAction(selectedRefund.id, "Overridden", "Manual override complete.")}>
                      Override & Approve
                    </Button>
                  </DialogFooter>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-start gap-4">
          <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600 shrink-0">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900">Administrator Override Policy</h4>
            <p className="text-sm text-blue-700 leading-relaxed max-w-3xl">
              Manual overrides allow you to authorize refunds even when the standard 48-hour cancellation window has passed or for non-refundable event categories. All overrides are logged in the <strong>Audit Logs</strong> for compliance monitoring. Use this feature to resolve legitimate customer disputes or documented emergencies.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
