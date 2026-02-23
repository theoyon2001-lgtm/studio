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
  UserCircle, 
  Star, 
  Mail, 
  MoreHorizontal,
  ArrowUpRight,
  Ticket,
  Calendar,
  Building2,
  ShieldCheck,
  UserCog,
  Loader2,
  Save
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
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"

const initialOrganizers = [
  { 
    id: "ORG-8801", 
    name: "LiveNation Global", 
    email: "ops@livenation.com", 
    company: "LiveNation Ent.", 
    status: "Active", 
    joined: "Oct 12, 2023",
    totalEvents: 142,
    rating: 4.9,
    avatar: "https://picsum.photos/seed/org1/100/100"
  },
  { 
    id: "ORG-8802", 
    name: "TechConf SF", 
    email: "events@techconf.sf", 
    company: "Independent", 
    status: "Active", 
    joined: "Nov 05, 2023",
    totalEvents: 12,
    rating: 4.7,
    avatar: "https://picsum.photos/seed/org2/100/100"
  },
  { 
    id: "ORG-8803", 
    name: "ArtHouse Collective", 
    email: "hello@arthouse.co", 
    company: "Creative Arts Ltd.", 
    status: "Pending", 
    joined: "Jan 20, 2024",
    totalEvents: 5,
    rating: 4.2,
    avatar: "https://picsum.photos/seed/org3/100/100"
  },
  { 
    id: "ORG-8804", 
    name: "Gourmet Group", 
    email: "partner@gourmet.net", 
    company: "Foodie Brands", 
    status: "Active", 
    joined: "Feb 15, 2024",
    totalEvents: 28,
    rating: 4.5,
    avatar: "https://picsum.photos/seed/org4/100/100"
  },
  { 
    id: "ORG-8805", 
    name: "Underground Sounds", 
    email: "booking@underground.uk", 
    company: "Independent", 
    status: "Suspended", 
    joined: "Mar 01, 2024",
    totalEvents: 18,
    rating: 3.8,
    avatar: "https://picsum.photos/seed/org5/100/100"
  }
]

export default function OrganizersPage() {
  const { toast } = useToast()
  const [organizers, setOrganizers] = useState(initialOrganizers)
  const [searchTerm, setSearchTerm] = useState("")
  const [editingUser, setEditingUser] = useState<typeof initialOrganizers[0] | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const filteredOrganizers = organizers.filter(org => 
    org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    org.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSavePermissions = () => {
    if (!editingUser) return
    setIsSaving(true)
    
    setTimeout(() => {
      setOrganizers(prev => prev.map(o => m.id === editingUser.id ? editingUser : o))
      setIsSaving(false)
      setEditingUser(null)
      toast({
        title: "Organizer Status Updated",
        description: `Profile credentials for ${editingUser.name} have been updated.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1200)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Active</Badge>
      case "Pending":
        return <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-200">Pending Review</Badge>
      case "Suspended":
        return <Badge variant="destructive">Suspended</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Event Organizers</h1>
            <p className="text-muted-foreground text-sm">Manage verified partners and independent creators hosting events on TicketFlow.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4 mr-2" /> Register New Organizer
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Organizers</div>
                <UserCircle className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">124</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" /> +12% this quarter
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Events Managed</div>
                <Ticket className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">Platform wide volume</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Avg. Rating</div>
                <Star className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">4.8 / 5.0</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Customer satisfaction</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Organizer Directory</CardTitle>
                <CardDescription>Verified profiles and event fulfillment history.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search name or ID..." 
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
                  <TableHead>Organizer Identity</TableHead>
                  <TableHead>Account Details</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrganizers.map((org) => (
                  <TableRow key={org.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-slate-200">
                          <AvatarImage src={org.avatar} alt={org.name} />
                          <AvatarFallback>{org.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{org.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{org.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-slate-700 flex items-center gap-1">
                          <Mail className="h-3 w-3 text-primary" /> {org.email}
                        </span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Building2 className="h-3 w-3" /> {org.company}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{org.totalEvents} Events</span>
                        <span className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> Since {org.joined}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm font-bold text-slate-900">
                        <Star className="h-3.5 w-3.5 text-accent fill-accent" />
                        {org.rating}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(org.status)}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Organizer Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 cursor-pointer" onSelect={() => setEditingUser(org)}>
                            <UserCog className="h-4 w-4 text-slate-400" /> Edit Permissions
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 cursor-pointer">
                            <Ticket className="h-4 w-4 text-slate-400" /> Audit Events
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-rose-600 font-bold gap-2 cursor-pointer">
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

        {/* Edit Organizer Permissions Dialog */}
        <Dialog open={!!editingUser} onOpenChange={(open) => !open && setEditingUser(null)}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <UserCog className="h-5 w-5 text-blue-600" /> Organizer Permissions
              </DialogTitle>
              <DialogDescription>
                Update account eligibility and verification for <span className="font-bold text-slate-900">{editingUser?.name}</span>.
              </DialogDescription>
            </DialogHeader>
            {editingUser && (
              <div className="space-y-6 pt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="org-status">Account Status</Label>
                    <Select 
                      value={editingUser.status} 
                      onValueChange={(v) => setEditingUser({...editingUser, status: v})}
                    >
                      <SelectTrigger id="org-status" className="h-11">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active (Verified)</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                        <SelectItem value="Pending">Pending Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Organization Type</Label>
                    <div className="p-3 bg-slate-50 rounded-lg border flex items-center gap-3">
                      <Building2 className="h-5 w-5 text-slate-400" />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{editingUser.company}</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Business Entity</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" />
                  <p className="text-xs text-blue-700 leading-tight">
                    Verified organizers can launch public events and request payouts without manual per-transaction secondary checks.
                  </p>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" className="flex-1" onClick={() => setEditingUser(null)}>
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1 bg-primary hover:bg-primary/90" 
                    onClick={handleSavePermissions}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                    Save Profile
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