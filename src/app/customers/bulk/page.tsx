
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
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Mail,
  UserX,
  Tag as TagIcon,
  Download,
  Search,
  Filter,
  Users,
  AlertCircle,
  Loader2,
  Separator
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const mockCustomers = [
  { id: "C-1", name: "Emma Wilson", email: "emma.w@example.com", status: "Active", ltv: "$1,240", joined: "2023-10-12" },
  { id: "C-2", name: "James Miller", email: "j.miller@mail.com", status: "Active", ltv: "$840", joined: "2023-11-05" },
  { id: "C-3", name: "Sophia Chen", email: "sophia.c@tech.io", status: "Suspended", ltv: "$0", joined: "2024-01-20" },
  { id: "C-4", name: "Michael Ross", email: "mross@legal.com", status: "Active", ltv: "$2,100", joined: "2024-02-15" },
  { id: "C-5", name: "Olivia Brown", email: "olivia.b@design.co", status: "Pending", ltv: "$120", joined: "2024-03-01" },
  { id: "C-6", name: "David Kim", email: "dkim@startup.co", status: "Active", ltv: "$450", joined: "2024-03-10" },
]

export default function BulkActionsPage() {
  const { toast } = useToast()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const toggleSelectAll = () => {
    if (selectedIds.length === mockCustomers.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(mockCustomers.map(c => c.id))
    }
  }

  const toggleSelectOne = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const handleBulkAction = (action: string) => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setSelectedIds([])
      toast({
        title: "Action Completed",
        description: `Successfully performed "${action}" on ${selectedIds.length} customers.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1500)
  }

  const filteredCustomers = mockCustomers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Bulk Customer Actions</h1>
            <p className="text-muted-foreground">Perform management tasks for multiple customers at once.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1.5 bg-blue-50 text-blue-700 border-blue-100">
              <Users className="h-4 w-4 mr-2" /> {mockCustomers.length} Total Targets
            </Badge>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <Card className="border-none shadow-lg bg-primary text-white sticky top-4 z-10 animate-in slide-in-from-top-4 duration-300">
            <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                  {selectedIds.length}
                </div>
                <div>
                  <p className="font-bold">Customers Selected</p>
                  <p className="text-[10px] text-blue-100 uppercase tracking-widest">Ready for batch processing</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-blue-50 gap-2"
                  onClick={() => handleBulkAction("Send Batch Email")}
                  disabled={isProcessing}
                >
                  {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                  Send Email
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-blue-50 gap-2"
                  onClick={() => handleBulkAction("Suspend Accounts")}
                  disabled={isProcessing}
                >
                  <UserX className="h-4 w-4" />
                  Suspend
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-blue-50 gap-2"
                  onClick={() => handleBulkAction("Add Tags")}
                  disabled={isProcessing}
                >
                  <TagIcon className="h-4 w-4" />
                  Tag
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="bg-white text-primary hover:bg-blue-50 gap-2"
                  onClick={() => handleBulkAction("Export Selection")}
                  disabled={isProcessing}
                >
                  <Download className="h-4 w-4" />
                  Export
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="text-white hover:bg-white/10"
                  onClick={() => setSelectedIds([])}
                >
                  Deselect All
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by name, email or status..." 
                    className="pl-8 h-10 bg-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="h-10">
                  <Filter className="h-4 w-4 mr-2" /> Filter
                </Button>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> Select customers to reveal batch command center.
              </p>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox 
                      checked={selectedIds.length === mockCustomers.length && mockCustomers.length > 0}
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Customer Identity</TableHead>
                  <TableHead>Contact Detail</TableHead>
                  <TableHead>Account Status</TableHead>
                  <TableHead>Lifetime Value</TableHead>
                  <TableHead>Joined Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <TableRow 
                      key={customer.id} 
                      className={`hover:bg-slate-50 transition-colors ${selectedIds.includes(customer.id) ? 'bg-blue-50/50' : ''}`}
                    >
                      <TableCell>
                        <Checkbox 
                          checked={selectedIds.includes(customer.id)}
                          onCheckedChange={() => toggleSelectOne(customer.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">{customer.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{customer.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-slate-600">{customer.email}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          customer.status === "Active" ? "bg-emerald-500" :
                          customer.status === "Suspended" ? "bg-rose-500" : "bg-orange-500"
                        }>
                          {customer.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-bold text-primary">{customer.ltv}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-slate-500">{customer.joined}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Users className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Individual View</DropdownMenuItem>
                            <DropdownMenuItem>Modify Tags</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-rose-600 font-bold">Suspend Account</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                      No customers found matching your criteria.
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
