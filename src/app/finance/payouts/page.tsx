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
  CheckCircle2,
  XCircle,
  PauseCircle,
  PlayCircle,
  Banknote,
  Users,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  HandCoins,
  ShieldCheck
} from "lucide-react"

interface PayoutRequest {
  id: string
  organizer: string
  amount: string
  status: "Pending" | "Approved" | "Held" | "Processed"
  requestedAt: string
  bankInfo: string
}

export default function PayoutControlPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [requests, setRequests] = useState<PayoutRequest[]>([
    {
      id: "PO-1001",
      organizer: "LiveNation Global",
      amount: "$42,500.00",
      status: "Pending",
      requestedAt: "Oct 24, 2023, 09:00 AM",
      bankInfo: "JP Morgan ****4421"
    },
    {
      id: "PO-1002",
      organizer: "TechConf SF",
      amount: "$12,800.00",
      status: "Held",
      requestedAt: "Oct 23, 2023, 02:15 PM",
      bankInfo: "Chase Bank ****9902"
    },
    {
      id: "PO-1003",
      organizer: "ArtHouse Collective",
      amount: "$8,450.00",
      status: "Pending",
      requestedAt: "Oct 24, 2023, 11:30 AM",
      bankInfo: "Wells Fargo ****1123"
    },
    {
      id: "PO-1004",
      organizer: "Gourmet Group",
      amount: "$3,200.00",
      status: "Approved",
      requestedAt: "Oct 22, 2023, 04:45 PM",
      bankInfo: "Bank of America ****5567"
    }
  ])

  const handleStatusChange = (id: string, newStatus: PayoutRequest["status"], message: string) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: newStatus } : req))
    toast({
      title: "Payout Updated",
      description: message,
      className: newStatus === "Approved" || newStatus === "Processed" ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-orange-50 border-orange-200 text-orange-900",
    })
  }

  const getStatusBadge = (status: PayoutRequest["status"]) => {
    switch (status) {
      case "Pending":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>
      case "Approved":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600"><CheckCircle2 className="h-3 w-3 mr-1" /> Approved</Badge>
      case "Held":
        return <Badge variant="destructive" className="bg-orange-500 hover:bg-orange-600"><PauseCircle className="h-3 w-3 mr-1" /> Held</Badge>
      case "Processed":
        return <Badge variant="outline" className="bg-slate-50">Processed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredRequests = requests.filter(req =>
    req.organizer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Payout Control</h1>
            <p className="text-muted-foreground">Manage and audit organizer withdrawal requests and fund releases.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <ShieldCheck className="h-4 w-4" /> Compliance Audit
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Pending</div>
                <Banknote className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">$50,950.00</div>
              <p className="text-[10px] text-muted-foreground mt-1">Awaiting approval</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Held Payments</div>
                <PauseCircle className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">$12,800.00</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Flagged for review</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Released (24h)</div>
                <PlayCircle className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">$8,400.00</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold">Successfully processed</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Organizers</div>
                <Users className="h-4 w-4 text-purple-500" />
              </div>
              <div className="text-2xl font-bold">142</div>
              <p className="text-[10px] text-muted-foreground mt-1">Withdrawing this period</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Withdrawal Requests</CardTitle>
                <CardDescription>Approve or hold payments for platform organizers.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search organizer or ID..." 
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
                  <TableHead>Request Identity</TableHead>
                  <TableHead>Organizer & Bank</TableHead>
                  <TableHead>Amount</TableHead>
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
                          <span className="font-medium text-sm text-slate-900">{req.organizer}</span>
                          <span className="text-[10px] text-primary flex items-center gap-1">
                            <HandCoins className="h-3 w-3" /> {req.bankInfo}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-bold text-slate-900">{req.amount}</span>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(req.status)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {req.status === "Pending" && (
                            <>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-8 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 border-emerald-200"
                                onClick={() => handleStatusChange(req.id, "Approved", "Withdrawal request approved and queued for release.")}
                              >
                                Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-8 text-orange-600 hover:bg-orange-50 hover:text-orange-700 border-orange-200"
                                onClick={() => handleStatusChange(req.id, "Held", "Payment has been placed on administrative hold.")}
                              >
                                Hold
                              </Button>
                            </>
                          )}
                          {req.status === "Approved" && (
                            <Button 
                              size="sm" 
                              className="h-8 bg-emerald-600 hover:bg-emerald-700 text-white"
                              onClick={() => handleStatusChange(req.id, "Processed", "Funds have been manually released to the organizer.")}
                            >
                              Release Funds
                            </Button>
                          )}
                          {req.status === "Held" && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-blue-600 hover:bg-blue-50 border-blue-200"
                              onClick={() => handleStatusChange(req.id, "Pending", "Hold removed. Request back in pending queue.")}
                            >
                              Resume
                            </Button>
                          )}
                          {req.status === "Processed" && (
                            <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" /> Finalized
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No withdrawal requests found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-sm bg-rose-50 border-l-4 border-l-rose-500">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-rose-900">Security Warning</h4>
                  <p className="text-xs text-rose-700 leading-relaxed">
                    2 payout requests exceed the standard threshold ($10,000) and require manual identity verification before fund release.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-blue-50 border-l-4 border-l-blue-500">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <HandCoins className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-blue-900">Manual Release Policy</h4>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Released funds are typically settled within 3-5 business days depending on the organizer's banking institution.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
