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
  Plus, 
  Filter, 
  Building2, 
  UserCog, 
  ShieldCheck, 
  Mail, 
  MoreHorizontal,
  ArrowUpRight,
  Briefcase,
  Users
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

export default function CompanyManagersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const managers = [
    { 
      id: "MGR-4421", 
      name: "Marcus Sterling", 
      email: "m.sterling@livenation.com", 
      company: "LiveNation Global", 
      status: "Active", 
      joined: "Oct 12, 2023",
      assignedEvents: 42,
      avatar: "https://picsum.photos/seed/mgr1/100/100"
    },
    { 
      id: "MGR-4422", 
      name: "Elena Rodriguez", 
      email: "elena.r@techconf.io", 
      company: "TechConf Global", 
      status: "Active", 
      joined: "Nov 05, 2023",
      assignedEvents: 12,
      avatar: "https://picsum.photos/seed/mgr2/100/100"
    },
    { 
      id: "MGR-4423", 
      name: "Julian Cho", 
      email: "j.cho@arthouse.co", 
      company: "ArtHouse Collective", 
      status: "Suspended", 
      joined: "Jan 20, 2024",
      assignedEvents: 8,
      avatar: "https://picsum.photos/seed/mgr3/100/100"
    },
    { 
      id: "MGR-4424", 
      name: "Sarah Vane", 
      email: "s.vane@gourmet.net", 
      company: "Gourmet Group", 
      status: "Active", 
      joined: "Feb 15, 2024",
      assignedEvents: 15,
      avatar: "https://picsum.photos/seed/mgr4/100/100"
    },
    { 
      id: "MGR-4425", 
      name: "Arthur Dent", 
      email: "a.dent@galaxy.com", 
      company: "Universal Events", 
      status: "Active", 
      joined: "Mar 01, 2024",
      assignedEvents: 28,
      avatar: "https://picsum.photos/seed/mgr5/100/100"
    }
  ]

  const filteredManagers = managers.filter(mgr => 
    mgr.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mgr.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Company Managers</h1>
            <p className="text-muted-foreground text-sm">Oversee accounts with high-level administrative access to specific companies and event portfolios.</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
            <Plus className="h-4 w-4 mr-2" /> Add Company Manager
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Managers</div>
                <Users className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">42</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +4 this month
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Companies</div>
                <Building2 className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">18</div>
              <p className="text-[10px] text-muted-foreground mt-1">Verified partner entities</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Compliance Rate</div>
                <ShieldCheck className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">100%</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">All sessions audited</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Manager Repository</CardTitle>
                <CardDescription>Manage administrative credentials and company associations.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by name or company..." 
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
                  <TableHead>Manager Identity</TableHead>
                  <TableHead>Associated Company</TableHead>
                  <TableHead>Portfolio</TableHead>
                  <TableHead>Joined Date</TableHead>
                  <TableHead>Account Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredManagers.map((mgr) => (
                  <TableRow key={mgr.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-slate-200">
                          <AvatarImage src={mgr.avatar} alt={mgr.name} />
                          <AvatarFallback>{mgr.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{mgr.name}</span>
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1 uppercase font-bold">
                            <Mail className="h-2.5 w-2.5" /> {mgr.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded">
                          <Building2 className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">{mgr.company}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-primary">{mgr.assignedEvents} Events</span>
                        <span className="text-[10px] text-muted-foreground italic">Portfolio size</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600 font-medium">{mgr.joined}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={mgr.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}>
                        {mgr.status}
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
                          <DropdownMenuLabel>Manager Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2">
                            <UserCog className="h-4 w-4 text-slate-400" /> Edit Permissions
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Building2 className="h-4 w-4 text-slate-400" /> Manage Company
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-rose-600 font-bold gap-2">
                            <ShieldCheck className="h-4 w-4" /> Revoke Access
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
