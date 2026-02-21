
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
import {
  Search,
  Filter,
  Download,
  CheckCircle2,
  XCircle,
  RotateCcw,
  CreditCard,
  ExternalLink,
  ArrowUpRight,
  AlertCircle,
  FileJson,
  Banknote
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const mockTransactions = [
  {
    id: "TX-9021",
    customer: "Emma Wilson",
    event: "Tomorrowland 2024",
    amount: "$450.00",
    status: "Success",
    date: "Oct 24, 2023, 03:00 PM",
    gateway: "Stripe",
    gatewayId: "ch_3Nabc123",
    response: { code: "succeeded", message: "Transaction successful", type: "charge.succeeded" }
  },
  {
    id: "TX-9022",
    customer: "James Miller",
    event: "Global Tech Summit",
    amount: "$120.00",
    status: "Failed",
    date: "Oct 24, 2023, 03:15 PM",
    gateway: "Stripe",
    gatewayId: "ch_3Nabc456",
    response: { code: "card_declined", message: "Insufficient funds", type: "error" }
  },
  {
    id: "TX-9023",
    customer: "Sophia Chen",
    event: "Tomorrowland 2024",
    amount: "$450.00",
    status: "Refunded",
    date: "Oct 23, 2023, 11:45 AM",
    gateway: "PayPal",
    gatewayId: "PAY-12345678",
    response: { code: "completed", message: "Refund processed via API", type: "refund.succeeded" }
  },
  {
    id: "TX-9024",
    customer: "Michael Ross",
    event: "Indie Film Festival",
    amount: "$85.00",
    status: "Success",
    date: "Oct 22, 2023, 09:30 AM",
    gateway: "Stripe",
    gatewayId: "ch_3Nabc789",
    response: { code: "succeeded", message: "Transaction successful", type: "charge.succeeded" }
  },
  {
    id: "TX-9025",
    customer: "Olivia Brown",
    event: "Summer Food Expo",
    amount: "$25.00",
    status: "Pending",
    date: "Oct 24, 2023, 04:00 PM",
    gateway: "PayPal",
    gatewayId: "PAY-87654321",
    response: { code: "pending", message: "Awaiting customer confirmation", type: "payment.pending" }
  }
]

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Success":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600 gap-1"><CheckCircle2 className="h-3 w-3" /> Success</Badge>
      case "Failed":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" /> Failed</Badge>
      case "Refunded":
        return <Badge variant="secondary" className="bg-orange-100 text-orange-700 gap-1 border-orange-200"><RotateCcw className="h-3 w-3" /> Refunded</Badge>
      case "Pending":
        return <Badge variant="outline" className="bg-slate-50 gap-1 italic">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredTransactions = mockTransactions.filter(tx =>
    tx.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.event.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Financial Transactions</h1>
            <p className="text-muted-foreground">Monitor and audit all payment activities across the platform.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export Audit Log
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Volume</div>
                <Banknote className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">$12,450.00</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> 98.2% Capture Rate
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Successful</div>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">1,102</div>
              <p className="text-[10px] text-muted-foreground mt-1">Settled payments</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-rose-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Failed</div>
                <XCircle className="h-4 w-4 text-rose-500" />
              </div>
              <div className="text-2xl font-bold">14</div>
              <p className="text-[10px] text-rose-600 mt-1 font-medium">Requires attention</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Refunded</div>
                <RotateCcw className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">$1,205</div>
              <p className="text-[10px] text-muted-foreground mt-1">Processed returns</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Recent Activities</CardTitle>
                <CardDescription>Comprehensive list of successful, failed, and refunded payments.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search TX ID or customer..." 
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
                  <TableHead>Transaction Detail</TableHead>
                  <TableHead>Customer & Event</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Gateway</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 text-sm">{tx.id}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-medium">{tx.date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm text-slate-900">{tx.customer}</span>
                        <span className="text-xs text-primary">{tx.event}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(tx.status)}
                    </TableCell>
                    <TableCell>
                      <span className={`font-bold ${tx.status === 'Failed' ? 'text-slate-400' : tx.status === 'Refunded' ? 'text-orange-600' : 'text-slate-900'}`}>
                        {tx.status === 'Refunded' ? `-${tx.amount}` : tx.amount}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-3 w-3 text-muted-foreground" />
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold">{tx.gateway}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{tx.gatewayId}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                            <FileJson className="h-4 w-4" />
                            View Response
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <FileJson className="h-5 w-5 text-blue-500" />
                              Gateway Response Payload
                            </DialogTitle>
                            <DialogDescription>
                              Detailed technical response from {tx.gateway} for Transaction {tx.id}.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="mt-4 bg-slate-900 rounded-lg p-4 font-mono text-xs text-blue-400 overflow-auto max-h-[300px]">
                            <pre>{JSON.stringify(tx.response, null, 2)}</pre>
                          </div>
                          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground italic">
                            <AlertCircle className="h-3 w-3" />
                            Use this information for debugging gateway integration errors.
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
