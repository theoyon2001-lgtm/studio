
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
  Download, 
  Users, 
  Calendar, 
  ChevronRight, 
  Filter,
  CheckCircle2,
  Ticket,
  Mail,
  MoreHorizontal,
  Loader2,
  Image as ImageIcon
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"

// Mock data for events and their respective customers
const mockSegments = [
  {
    id: "evt-1",
    name: "Tomorrowland 2024",
    date: "July 15, 2024",
    attendees: 1240,
    status: "Active",
    customers: [
      { id: "C-1", name: "Emma Wilson", email: "emma.w@example.com", ticket: "VIP", status: "Confirmed", joined: "Oct 12, 2023", avatar: "https://picsum.photos/seed/customer1/100/100" },
      { id: "C-2", name: "James Miller", email: "j.miller@mail.com", ticket: "General", status: "Confirmed", joined: "Nov 05, 2023", avatar: "https://picsum.photos/seed/customer2/100/100" },
      { id: "C-3", name: "Michael Ross", email: "mross@legal.com", ticket: "VIP", status: "Pending", joined: "Feb 15, 2024", avatar: "https://picsum.photos/seed/customer4/100/100" },
    ]
  },
  {
    id: "evt-2",
    name: "Global Tech Summit",
    date: "Sept 10, 2024",
    attendees: 450,
    status: "Pending",
    customers: [
      { id: "C-4", name: "Sophia Chen", email: "sophia.c@tech.io", ticket: "Early Bird", status: "Confirmed", joined: "Jan 20, 2024", avatar: "https://picsum.photos/seed/customer3/100/100" },
      { id: "C-5", name: "David Kim", email: "dkim@startup.co", ticket: "Speaker", status: "Confirmed", joined: "Mar 10, 2024", avatar: "https://picsum.photos/seed/customer6/100/100" },
    ]
  },
  {
    id: "evt-3",
    name: "Indie Film Festival",
    date: "August 05, 2024",
    attendees: 850,
    status: "Active",
    customers: [
      { id: "C-6", name: "Olivia Brown", email: "olivia.b@design.co", ticket: "Full Pass", status: "Confirmed", joined: "Mar 01, 2024", avatar: "https://picsum.photos/seed/customer5/100/100" },
    ]
  }
]

export default function SegmentationPage() {
  const { toast } = useToast()
  const [selectedEventId, setSelectedEventId] = useState(mockSegments[0].id)
  const [searchTerm, setSearchTerm] = useState("")
  const [isExporting, setIsExporting] = useState(false)

  const selectedEvent = mockSegments.find(e => e.id === selectedEventId) || mockSegments[0]
  
  const filteredCustomers = selectedEvent.customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleExportCSV = async () => {
    setIsExporting(true)
    
    try {
      // 1. Prepare CSV Content (including Avatar URL)
      const headers = ["Customer ID", "Name", "Email", "Ticket Type", "Status", "Joined Date", "Avatar Image URL"]
      const csvRows = [
        headers.join(","),
        ...filteredCustomers.map(c => [
          c.id,
          `"${c.name}"`,
          `"${c.email}"`,
          c.ticket,
          c.status,
          c.joined,
          `"${c.avatar}"`
        ].join(","))
      ].join("\n")

      // 2. Download CSV
      const blob = new Blob([csvRows], { type: "text/csv;charset=utf-8;" })
      const link = document.createElement("a")
      const url = URL.createObjectURL(blob)
      link.setAttribute("href", url)
      link.setAttribute("download", `attendees_${selectedEvent.name.replace(/\s+/g, '_').toLowerCase()}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      // 3. Inform user about media export
      toast({
        title: "Exporting Data & Media",
        description: `Attendee list generated. Now downloading ${filteredCustomers.length} profile pictures...`,
      })

      // 4. Download Images individually
      // Staggered to prevent browser blocking and heavy CPU usage
      for (let i = 0; i < filteredCustomers.length; i++) {
        const customer = filteredCustomers[i];
        
        // Wait 250ms between each download to be browser-friendly
        if (i > 0) await new Promise(resolve => setTimeout(resolve, 250));
        
        try {
          const response = await fetch(customer.avatar);
          if (!response.ok) throw new Error('Network response was not ok');
          
          const imgBlob = await response.blob();
          const imgUrl = window.URL.createObjectURL(imgBlob);
          const imgLink = document.createElement('a');
          imgLink.href = imgUrl;
          imgLink.download = `${customer.name.replace(/\s+/g, '_')}_profile.jpg`;
          document.body.appendChild(imgLink);
          imgLink.click();
          document.body.removeChild(imgLink);
          window.URL.revokeObjectURL(imgUrl);
        } catch (imgError) {
          console.error(`Failed to download image for ${customer.name}`, imgError);
        }
      }

      toast({
        title: "Success",
        description: "Export process complete. All data and images have been saved.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    } catch (error) {
      console.error("Export error:", error)
      toast({
        variant: "destructive",
        title: "Export Failed",
        description: "An error occurred while generating the segment export.",
      })
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Customer Segmentation</h1>
            <p className="text-muted-foreground">Analyze event-wise attendee lists and export target data.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleExportCSV} 
            className="gap-2 border-primary text-primary hover:bg-primary/5 font-bold h-11 shadow-sm"
            disabled={isExporting}
          >
            {isExporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            {isExporting ? "Exporting Media..." : "Export Data & Pictures"}
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Sidebar: Event Selection */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="bg-slate-50/50 border-b p-4">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">Select Event Segment</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {mockSegments.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEventId(event.id)}
                      className={`w-full flex items-center justify-between p-4 text-left transition-all hover:bg-slate-50 ${selectedEventId === event.id ? 'bg-primary/5 border-r-4 border-primary' : ''}`}
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className={`text-sm font-bold truncate ${selectedEventId === event.id ? 'text-primary' : 'text-slate-900'}`}>{event.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {event.date}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${selectedEventId === event.id ? 'text-primary translate-x-1' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-800 text-white">
              <CardContent className="pt-6">
                <div className="text-sm font-medium opacity-80 mb-1">Segment Size</div>
                <div className="text-2xl font-bold">{selectedEvent.attendees}</div>
                <p className="text-[10px] mt-2 opacity-60">Confirmed attendees for this event</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content: Attendee List */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" /> {selectedEvent.name} Attendees
                    </CardTitle>
                    <CardDescription>View and manage customers registered for this specific event.</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search attendees..." 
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
                      <TableHead>Customer</TableHead>
                      <TableHead>Ticket Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Registration Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCustomers.length > 0 ? (
                      filteredCustomers.map((customer) => (
                        <TableRow key={customer.id} className="hover:bg-slate-50/50 transition-colors">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-9 w-9 border border-slate-200">
                                <AvatarImage src={customer.avatar} alt={customer.name} />
                                <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex flex-col min-w-0">
                                <span className="font-bold text-slate-900 truncate text-sm">{customer.name}</span>
                                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                                  <Mail className="h-3 w-3" /> {customer.email}
                                </span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="font-medium bg-blue-50 text-blue-700 border-blue-100 gap-1">
                              <Ticket className="h-3 w-3" /> {customer.ticket}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={customer.status === "Confirmed" ? "bg-emerald-500 hover:bg-emerald-600 gap-1" : "bg-orange-500 hover:bg-orange-600 gap-1"}>
                              {customer.status === "Confirmed" ? <CheckCircle2 className="h-3 w-3" /> : <MoreHorizontal className="h-3 w-3" />}
                              {customer.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-xs text-slate-600">{customer.joined}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>View Profile</DropdownMenuItem>
                                <DropdownMenuItem>Edit Registration</DropdownMenuItem>
                                <DropdownMenuItem className="text-rose-600">Cancel Registration</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                          No attendees found matching your search.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
