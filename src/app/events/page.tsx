
"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardShell } from "@/components/dashboard-shell"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Search, 
  Plus, 
  Filter, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Eye,
  Edit3,
  Trash2,
  Download,
  Loader2,
  Save
} from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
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

const initialEvents = [
  { 
    id: "482910", 
    name: "Tomorrowland 2024", 
    organizer: "LiveNation", 
    category: "Music", 
    status: "Approved", 
    date: "July 15, 2024",
    venue: "Boom, Belgium",
    image: "https://picsum.photos/seed/event1/800/600",
    ticketsSold: "98%"
  },
  { 
    id: "992102", 
    name: "Global Tech Summit", 
    organizer: "TechConf Global", 
    category: "Conference", 
    status: "Pending", 
    date: "Sept 10, 2024",
    venue: "Convention Center, SF",
    image: "https://picsum.photos/seed/event2/800/600",
    ticketsSold: "45%"
  },
  { 
    id: "110293", 
    name: "Indie Film Festival", 
    organizer: "ArtHouse Collective", 
    category: "Cinema", 
    status: "Approved", 
    date: "August 05, 2024",
    venue: "The Grand Theatre, NY",
    image: "https://picsum.photos/seed/event3/800/600",
    ticketsSold: "72%"
  },
  { 
    id: "552918", 
    name: "Charity Gala 2024", 
    organizer: "Helping Hands", 
    category: "Gala", 
    status: "Rejected", 
    date: "Oct 12, 2024",
    venue: "Hilton Ballroom",
    image: "https://picsum.photos/seed/event4/800/600",
    ticketsSold: "0%"
  },
  { 
    id: "882104", 
    name: "Summer Food Expo", 
    organizer: "Gourmet Group", 
    category: "Food & Drink", 
    status: "Approved", 
    date: "June 20, 2024",
    venue: "Exhibition Park",
    image: "https://picsum.photos/seed/event5/800/600",
    ticketsSold: "88%"
  },
]

export default function EventsPage() {
  const { toast } = useToast()
  const [events, setEvents] = useState(initialEvents)
  const [searchTerm, setSearchTerm] = useState("")
  const [editingEvent, setEditingEvent] = useState<typeof initialEvents[0] | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const handleExportCSV = () => {
    const headers = ["ID", "Event Name", "Organizer", "Category", "Status", "Date", "Venue", "Tickets Sold"]
    const csvRows = [
      headers.join(","),
      ...events.map(event => [
        event.id,
        `"${event.name}"`,
        `"${event.organizer}"`,
        `"${event.category}"`,
        event.status,
        `"${event.date}"`,
        `"${event.venue}"`,
        event.ticketsSold
      ].join(","))
    ].join("\n")

    const blob = new Blob([csvRows], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", "ticketflow_events_export.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return (
          <Badge className="bg-emerald-500 hover:bg-emerald-600 gap-1">
            <CheckCircle2 className="h-3 w-3" /> Approved
          </Badge>
        )
      case "Pending":
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200 gap-1 border-orange-200">
            <Clock className="h-3 w-3" /> Pending
          </Badge>
        )
      case "Rejected":
        return (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" /> Rejected
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEvent) return
    
    setIsSaving(true)
    setTimeout(() => {
      setEvents(prev => prev.map(evt => evt.id === editingEvent.id ? editingEvent : evt))
      setIsSaving(false)
      setEditingEvent(null)
      toast({
        title: "Event Updated",
        description: "Event record has been successfully updated.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleDelete = (id: string, name: string) => {
    setEvents(prev => prev.filter(evt => evt.id !== id))
    toast({
      title: "Event Deleted",
      description: `${name} has been removed from the platform.`,
      variant: "destructive"
    })
  }

  const filteredEvents = events.filter(evt => 
    evt.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    evt.organizer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    evt.id.includes(searchTerm)
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Event Control Center</h1>
            <p className="text-muted-foreground">Monitor, approve, and manage all events across the platform.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportCSV}>
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-white font-bold">
              <Link href="/events/create">
                <Plus className="h-4 w-4 mr-2" /> Create New Event
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Total Events</div>
              <div className="text-2xl font-bold">{events.length}</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Pending Approval</div>
              <div className="text-2xl font-bold text-orange-600">
                {events.filter(e => e.status === "Pending").length}
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Active Today</div>
              <div className="text-2xl font-bold text-emerald-600">12</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Reported</div>
              <div className="text-2xl font-bold text-rose-600">3</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>All Events</CardTitle>
                <CardDescription>Comprehensive list of platform events and status.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search event or organizer..." 
                    className="pl-8 h-9" 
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
                  <TableHead className="w-[100px]">Event ID</TableHead>
                  <TableHead className="w-[300px]">Event Details</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date & Venue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sales</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>
                      <span className="font-mono text-xs font-bold text-primary">#{event.id}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 rounded overflow-hidden flex-shrink-0 bg-slate-100">
                          <Image 
                            src={event.image} 
                            alt={event.name} 
                            fill 
                            className="object-cover"
                            data-ai-hint="event poster"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-slate-900 truncate">{event.name}</span>
                          <span className="text-xs text-muted-foreground truncate">by {event.organizer}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{event.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col text-sm">
                        <span className="flex items-center gap-1.5 text-slate-700">
                          <Calendar className="h-3 w-3 text-primary" /> {event.date}
                        </span>
                        <span className="flex items-center gap-1.5 text-muted-foreground text-xs mt-1">
                          <MapPin className="h-3 w-3" /> {event.venue}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(event.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 w-20">
                        <span className="text-xs font-medium">{event.ticketsSold} sold</span>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: event.ticketsSold }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500" title="View Details" asChild>
                          <Link href={`/events/${event.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-blue-500" 
                          title="Edit Event"
                          onClick={() => setEditingEvent(event)}
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-rose-500" 
                          title="Delete Event"
                          onClick={() => handleDelete(event.id, event.name)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Edit Dialog */}
        <Dialog open={!!editingEvent} onOpenChange={(open) => !open && setEditingEvent(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit3 className="h-5 w-5 text-blue-600" /> Quick Edit Event
              </DialogTitle>
              <DialogDescription>
                Update the core record for Event #{editingEvent?.id}.
              </DialogDescription>
            </DialogHeader>
            {editingEvent && (
              <form onSubmit={handleSaveEdit} className="space-y-4 py-4">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editName">Event Name</Label>
                    <Input 
                      id="editName" 
                      value={editingEvent.name} 
                      onChange={e => setEditingEvent({...editingEvent, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="editCategory">Category</Label>
                      <Select 
                        value={editingEvent.category} 
                        onValueChange={v => setEditingEvent({...editingEvent, category: v})}
                      >
                        <SelectTrigger id="editCategory">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Music">Music</SelectItem>
                          <SelectItem value="Conference">Conference</SelectItem>
                          <SelectItem value="Cinema">Cinema</SelectItem>
                          <SelectItem value="Gala">Gala</SelectItem>
                          <SelectItem value="Food & Drink">Food & Drink</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="editStatus">Status</Label>
                      <Select 
                        value={editingEvent.status} 
                        onValueChange={v => setEditingEvent({...editingEvent, status: v})}
                      >
                        <SelectTrigger id="editStatus">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Approved">Approved</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editVenue">Venue</Label>
                    <Input 
                      id="editVenue" 
                      value={editingEvent.venue} 
                      onChange={e => setEditingEvent({...editingEvent, venue: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <DialogFooter className="pt-4 border-t gap-2 sm:gap-0">
                  <Button variant="outline" type="button" onClick={() => setEditingEvent(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSaving} className="bg-primary px-8">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                    Save Changes
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardShell>
  )
}
