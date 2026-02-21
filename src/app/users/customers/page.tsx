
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
  UserCircle, 
  Mail, 
  MoreHorizontal,
  ArrowUpRight,
  ShoppingBag,
  ShieldCheck,
  UserCog,
  DollarSign,
  Ticket
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function CustomersManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const customers = [
    { 
      id: "CUST-1024", 
      name: "Emma Wilson", 
      email: "emma.w@example.com", 
      status: "Active", 
      joined: "Oct 12, 2023",
      totalSpent: "$1,240.00",
      tickets: 14,
      avatar: "https://picsum.photos/seed/cust1/100/100"
    },
    { 
      id: "CUST-1025", 
      name: "James Miller", 
      email: "j.miller@mail.com", 
      status: "Active", 
      joined: "Nov 05, 2023",
      totalSpent: "$840.50",
      tickets: 8,
      avatar: "https://picsum.photos/seed/cust2/100/100"
    },
    { 
      id: "CUST-1026", 
      name: "Sophia Chen", 
      email: "sophia.c@tech.io", 
      status: "Suspended", 
      joined: "Jan 20, 2024",
      totalSpent: "$0.00",
      tickets: 0,
      avatar: "https://picsum.photos/seed/cust3/100/100"
    },
    { 
      id: "CUST-1027", 
      name: "Michael Ross", 
      email: "mross@legal.com", 
      status: "Active", 
      joined: "Feb 15, 2024",
      totalSpent: "$2,100.00",
      tickets: 22,
      avatar: "https://picsum.photos/seed/cust4/100/100"
    },
    { 
      id: "CUST-1028", 
      name: "Olivia Brown", 
      email: "olivia.b@design.co", 
      status: "Pending", 
      joined: "Mar 01, 2024",
      totalSpent: "$120.00",
      tickets: 2,
      avatar: "https://picsum.photos/seed/cust5/100/100"
    }
  ]

  const filteredCustomers = customers.filter(cust => 
    cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cust.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cust.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Regular Users / Customers</h1>
            <p className="text-muted-foreground text-sm">Manage platform customers, track their purchasing behavior and account status.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Customers</div>
                <UserCircle className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">12,842</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +12% Growth
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Lifetime Value</div>
                <DollarSign className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">$245.80</div>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">Per unique customer</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Active This Month</div>
                <ShoppingBag className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">4,520</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Purchasing users</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Customer Directory</CardTitle>
                <CardDescription>View and manage regular user accounts.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by name or email..." 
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
                  <TableHead>Customer Identity</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead>Member Since</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((cust) => (
                  <TableRow key={cust.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-slate-200">
                          <AvatarImage src={cust.avatar} alt={cust.name} />
                          <AvatarFallback>{cust.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{cust.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{cust.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-medium text-slate-700 flex items-center gap-1">
                        <Mail className="h-3 w-3 text-primary" /> {cust.email}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-primary">{cust.totalSpent}</span>
                        <span className="text-[10px] text-muted-foreground italic">{cust.tickets} tickets purchased</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600 font-medium">{cust.joined}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={cust.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}>
                        {cust.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Customer Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2">
                            <UserCog className="h-4 w-4 text-slate-400" /> Edit Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Ticket className="h-4 w-4 text-slate-400" /> Transaction History
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-rose-600 font-bold gap-2">
                            <ShieldCheck className="h-4 w-4" /> Suspend Account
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
