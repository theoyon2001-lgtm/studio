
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
  Plus,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  History,
  AlertCircle,
  User,
  ShieldCheck,
  CreditCard,
  DollarSign,
  Wallet
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function WalletAdjustmentsPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const [logs, setLogs] = useState([
    { id: "WA-101", user: "LiveNation Global", type: "Organizer", amount: "+$500.00", reason: "Operational Bonus", date: "Oct 24, 2023", admin: "Super Admin" },
    { id: "WA-102", user: "Emma Wilson", type: "Customer", amount: "+$25.00", reason: "Cashback Adjustment", date: "Oct 23, 2023", admin: "Admin-02" },
    { id: "WA-103", user: "TechConf SF", type: "Organizer", amount: "-$120.00", reason: "Balance Correction", date: "Oct 22, 2023", admin: "Super Admin" },
  ])

  const handleAddAdjustment = (e: React.FormEvent) => {
    e.preventDefault()
    setIsDialogOpen(false)
    toast({
      title: "Adjustment Successful",
      description: "Wallet balance has been modified and logged correctly.",
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  const filteredLogs = logs.filter(log => 
    log.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Wallet Adjustments</h1>
            </div>
            <p className="text-muted-foreground text-sm">Purpose: Manually manage user wallet balances including balance additions, deductions, and cashback adjustments.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
                <Plus className="h-4 w-4 mr-2" /> New Adjustment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create Wallet Adjustment</DialogTitle>
                <DialogDescription>
                  Apply a manual credit or debit to a specific user's balance.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddAdjustment} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="user">Target User (ID or Email)</Label>
                  <Input id="user" placeholder="e.g. customer@example.com" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Action Type</Label>
                    <Select defaultValue="credit">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="credit">Add Balance (+)</SelectItem>
                        <SelectItem value="debit">Deduct Balance (-)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount ($)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="amount" type="number" placeholder="0.00" className="pl-9" required />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Adjustment</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cashback">Cashback Adjustment</SelectItem>
                      <SelectItem value="bonus">Performance Bonus</SelectItem>
                      <SelectItem value="correction">Balance Correction</SelectItem>
                      <SelectItem value="compensation">Dispute Compensation</SelectItem>
                      <SelectItem value="other">Other (Manual Note)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full">Confirm Adjustment</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Volume</div>
                <History className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">$12,402.50</div>
              <p className="text-[10px] text-muted-foreground mt-1">Adjustments this quarter</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Review</div>
                <AlertCircle className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">14</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Dispute compensations</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Audited Rate</div>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">99.8%</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold">Accuracy verification</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Adjustment Audit Log</CardTitle>
                <CardDescription>Permanent record of all manual balance modifications including Add/Deduct and Cashback.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search user or ID..." 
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
                  <TableHead>User Identity</TableHead>
                  <TableHead>Account Type</TableHead>
                  <TableHead>Adjustment</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead className="text-right">Authorized By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{log.id}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">{log.date}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-3 w-3 text-slate-400" />
                          <span className="font-medium text-sm text-slate-900">{log.user}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-white text-[10px] uppercase font-bold">{log.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 font-bold">
                          {log.amount.startsWith('+') ? (
                            <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                          ) : (
                            <ArrowDownLeft className="h-3 w-3 text-rose-500" />
                          )}
                          <span className={log.amount.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}>
                            {log.amount}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm italic text-slate-600">{log.reason}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2 text-xs font-bold text-primary">
                          <CreditCard className="h-3 w-3" /> {log.admin}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground italic">
                      No matching records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
