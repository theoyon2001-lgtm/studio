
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
import { Label } from "@/components/ui/label"
import { 
  Search, 
  Filter, 
  UserPlus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Calendar,
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Edit2,
  Loader2,
  Save,
  User as UserIcon
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"

const initialCustomers = [
  { 
    id: "C-1024", 
    name: "Emma Wilson", 
    email: "emma.w@example.com", 
    phone: "+1 234 567 890", 
    status: "Active", 
    joined: "Oct 12, 2023",
    totalSpent: "$1,240.00",
    tickets: 14,
    avatar: "https://picsum.photos/seed/customer1/100/100"
  },
  { 
    id: "C-1025", 
    name: "James Miller", 
    email: "j.miller@mail.com", 
    phone: "+1 987 654 321", 
    status: "Active", 
    joined: "Nov 05, 2023",
    totalSpent: "$840.50",
    tickets: 8,
    avatar: "https://picsum.photos/seed/customer2/100/100"
  },
  { 
    id: "C-1026", 
    name: "Sophia Chen", 
    email: "sophia.c@tech.io", 
    phone: "+1 444 222 111", 
    status: "Suspended", 
    joined: "Jan 20, 2024",
    totalSpent: "$0.00",
    tickets: 0,
    avatar: "https://picsum.photos/seed/customer3/100/100"
  },
  { 
    id: "C-1027", 
    name: "Michael Ross", 
    email: "mross@legal.com", 
    phone: "+1 555 777 888", 
    status: "Active", 
    joined: "Feb 15, 2024",
    totalSpent: "$2,100.00",
    tickets: 22,
    avatar: "https://picsum.photos/seed/customer4/100/100"
  },
  { 
    id: "C-1028", 
    name: "Olivia Brown", 
    email: "olivia.b@design.co", 
    phone: "+1 333 999 000", 
    status: "Pending", 
    joined: "Mar 01, 2024",
    totalSpent: "$120.00",
    tickets: 2,
    avatar: "https://picsum.photos/seed/customer5/100/100"
  }
]

export default function CustomersPage() {
  const { toast } = useToast()
  const [customers, setCustomers] = useState(initialCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    status: "Active"
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600 gap-1"><CheckCircle2 className="h-3 w-3" /> Active</Badge>
      case "Suspended":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" /> Suspended</Badge>
      case "Pending":
        return <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200 gap-1 border-orange-200"><Clock className="h-3 w-3" /> Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleExport = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Status", "Joined", "Total Spent", "Tickets"]
    const data = customers.map(c => [c.id, c.name, c.email, c.phone, c.status, c.joined, c.totalSpent, c.tickets])
    
    const csvContent = [headers.join(","), ...data.map(row => row.join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.setAttribute("href", URL.createObjectURL(blob))
    link.setAttribute("download", "ticketflow_customers_export.csv")
    link.click()
    
    toast({
      title: "Export Successful",
      description: "Customer database has been exported to CSV.",
    })
  }

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    // Simulate API call
    setTimeout(() => {
      const customer = {
        id: `C-${Math.floor(1000 + Math.random() * 9000)}`,
        ...newCustomer,
        joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'Y' }),
        totalSpent: "$0.00",
        tickets: 0,
        avatar: `https://picsum.photos/seed/${Math.random()}/100/100`
      }
      
      setCustomers([customer, ...customers])
      setIsSaving(false)
      setIsAddDialogOpen(false)
      setNewCustomer({ name: "", email: "", phone: "", status: "Active" })
      
      toast({
        title: "Customer Added",
        description: `${customer.name} has been successfully registered.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1200)
  }

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Customer Database</h1>
            <p className="text-muted-foreground">Manage and analyze your platform's customer base.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
            
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent hover:bg-accent/90 text-white font-bold">
                  <UserPlus className="h-4 w-4 mr-2" /> Add Customer
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <UserIcon className="h-5 w-5 text-primary" /> Register New Customer
                  </DialogTitle>
                  <DialogDescription>
                    Create a new customer profile manually. This will not trigger a password setup email.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddCustomer} className="space-y-5 py-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="e.g. Elena Gilbert" 
                        required 
                        value={newCustomer.name}
                        onChange={e => setNewCustomer({...newCustomer, name: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input 
                          id="email" 
                          type="email"
                          placeholder="elena@example.com" 
                          required 
                          value={newCustomer.email}
                          onChange={e => setNewCustomer({...newCustomer, email: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          type="tel"
                          placeholder="+1 234..." 
                          required 
                          value={newCustomer.phone}
                          onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Initial Status</Label>
                      <Select 
                        value={newCustomer.status} 
                        onValueChange={v => setNewCustomer({...newCustomer, status: v})}
                      >
                        <SelectTrigger id="status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Pending">Pending Review</SelectItem>
                          <SelectItem value="Suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter className="pt-4 border-t gap-2 sm:gap-0">
                    <Button variant="outline" type="button" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isSaving} className="bg-primary px-8">
                      {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                      Add to Database
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Total Customers</div>
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><UserIcon className="h-4 w-4" /></div>
              </div>
              <div className="text-2xl font-bold">12,842</div>
              <p className="text-xs text-emerald-600 mt-1 font-medium">+12% from last month</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Active Sessions</div>
                <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><CheckCircle2 className="h-4 w-4" /></div>
              </div>
              <div className="text-2xl font-bold">452</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">Currently online</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Average LTV</div>
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Avatar className="h-4 w-4" /></div>
              </div>
              <div className="text-2xl font-bold">$245.80</div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">Lifetime Value</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">All Customers</CardTitle>
                <CardDescription>View and manage all registered users.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search name, email..." 
                    className="pl-8 h-9 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" /> Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-[300px]">Customer</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead>Joined Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-slate-200">
                          <AvatarImage src={customer.avatar} alt={customer.name} />
                          <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-slate-900 truncate">{customer.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{customer.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 text-sm">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <Mail className="h-3 w-3 text-primary" /> {customer.email}
                        </span>
                        <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
                          <Phone className="h-3 w-3" /> {customer.phone}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <span className="font-bold text-slate-900">{customer.totalSpent}</span>
                        <span className="text-xs text-muted-foreground">{customer.tickets} tickets purchased</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5 text-sm text-slate-600">
                        <Calendar className="h-3 w-3" /> {customer.joined}
                      </span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(customer.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 cursor-pointer">
                            <Eye className="h-4 w-4 text-slate-400" /> View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 cursor-pointer">
                            <Edit2 className="h-4 w-4 text-slate-400" /> Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-rose-600 focus:text-rose-600 cursor-pointer">
                            <XCircle className="h-4 w-4" /> Suspend Account
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
