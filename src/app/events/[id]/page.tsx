
"use client"

import { useParams, useRouter } from "next/navigation"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Edit,
  Trash,
  Save,
  Loader2
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"

export default function EventDetailsPage() {
  const { id } = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // State-driven event data for real-time updates
  const [event, setEvent] = useState({
    id: id as string,
    name: "Tomorrowland 2024",
    organizer: "LiveNation Global",
    category: "music",
    status: "Approved",
    startDate: "2024-07-15T12:00",
    endDate: "2024-07-17T23:59",
    venue: "Boom, Belgium",
    address: "PRC de Schorre, Schommelei, 2850 Boom",
    description: "The world's biggest electronic dance music festival. Featuring multiple stages and top-tier DJs from across the globe.",
    image: "https://picsum.photos/seed/event1/1200/600",
    price: 450,
    totalCapacity: 200000,
    ticketsSold: 196000,
    approvalStatus: "Approved",
    approvedBy: "System Auto-Admin",
    approvedAt: "Jan 12, 2024",
  })

  // Form state for editing
  const [editForm, setEditForm] = useState({ ...event })

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    
    // Simulate API update
    setTimeout(() => {
      setEvent({ ...editForm })
      setIsSaving(false)
      setIsEditDialogOpen(false)
      toast({
        title: "Event Updated",
        description: "Event details have been successfully synchronized across the platform.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1200)
  }

  const handleDelete = () => {
    setIsDeleting(true)
    // Simulate API deletion
    setTimeout(() => {
      setIsDeleting(false)
      toast({
        title: "Event Deleted",
        description: `Event #${event.id} has been permanently removed from the system.`,
        variant: "destructive",
      })
      router.push("/events")
    }, 1500)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600 px-3 py-1 text-sm"><CheckCircle2 className="h-4 w-4 mr-2" /> Approved</Badge>
      case "Pending":
        return <Badge variant="secondary" className="bg-orange-100 text-orange-700 px-3 py-1 text-sm"><Clock className="h-4 w-4 mr-2" /> Pending Approval</Badge>
      case "Rejected":
        return <Badge variant="destructive" className="px-3 py-1 text-sm"><XCircle className="h-4 w-4 mr-2" /> Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const salesPercentage = (event.ticketsSold / event.totalCapacity) * 100

  return (
    <DashboardShell>
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold font-headline tracking-tight">{event.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-muted-foreground text-sm">Event ID: {event.id}</span>
                <span className="text-slate-300">•</span>
                <span className="text-sm font-medium text-primary">{event.organizer}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2" onClick={() => setIsEditDialogOpen(true)}>
              <Edit className="h-4 w-4" /> Edit Event
            </Button>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="gap-2">
                  <Trash className="h-4 w-4" /> Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete <strong>{event.name}</strong> and remove all associated ticket data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={(e) => {
                      e.preventDefault()
                      handleDelete()
                    }}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    disabled={isDeleting}
                  >
                    {isDeleting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : "Yes, Delete Event"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="relative aspect-[2/1] w-full">
                <Image 
                  src={event.image} 
                  alt={event.name} 
                  fill 
                  className="object-cover"
                  priority
                />
                <div className="absolute top-4 right-4">
                  {getStatusBadge(event.status)}
                </div>
              </div>
              <CardContent className="pt-8 px-8">
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">About this Event</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 py-6 border-y border-slate-100">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Start Time</p>
                          <p className="text-sm font-medium">{new Date(event.startDate).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                          <Clock className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">End Time</p>
                          <p className="text-sm font-medium">{new Date(event.endDate).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Venue</p>
                          <p className="text-sm font-medium">{event.venue}</p>
                          <p className="text-xs text-muted-foreground">{event.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                          <Users className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category</p>
                          <Badge variant="outline" className="mt-1 capitalize">{event.category}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Approval History</CardTitle>
                <CardDescription>Administrative logs for this event's status changes.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Approved by {event.approvedBy}</p>
                        <p className="text-xs text-muted-foreground">{event.approvedAt}</p>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-primary text-white">
              <CardHeader>
                <CardTitle className="text-xl">Financial Snapshot</CardTitle>
                <CardDescription className="text-blue-100/70">Current ticketing performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-end justify-between mb-2">
                    <p className="text-sm text-blue-100">Total Revenue</p>
                    <p className="text-2xl font-bold">${(event.ticketsSold * event.price).toLocaleString()}</p>
                  </div>
                  <div className="flex items-end justify-between">
                    <p className="text-sm text-blue-100">Ticket Price</p>
                    <p className="text-lg font-semibold">${event.price}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm text-blue-100">Tickets Sold</p>
                    <p className="text-sm font-bold">{event.ticketsSold.toLocaleString()} / {event.totalCapacity.toLocaleString()}</p>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-1000" 
                      style={{ width: `${salesPercentage}%` }}
                    />
                  </div>
                  <p className="text-[10px] mt-2 text-blue-200 text-right font-medium">{salesPercentage.toFixed(1)}% Capacity Reached</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" className="w-full font-bold">
                  View Full Sales Report
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button variant="outline" className="w-full justify-start gap-2 h-12 text-slate-700">
                  <ExternalLink className="h-4 w-4" /> View Public Page
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-12 text-slate-700">
                  <Users className="h-4 w-4" /> Manage Attendees
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-12 text-rose-600 hover:text-rose-700">
                  <AlertTriangle className="h-4 w-4" /> Report Concern
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm overflow-hidden">
              <div className="p-4 bg-orange-50 border-b border-orange-100">
                <h4 className="text-sm font-bold text-orange-700 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> Fraud Protection
                </h4>
              </div>
              <CardContent className="pt-4">
                <p className="text-xs text-slate-600 mb-4">AI analysis has detected no suspicious purchasing behavior for this event.</p>
                <Button variant="ghost" size="sm" className="w-full text-orange-600 hover:text-orange-700 hover:bg-orange-50 text-xs font-bold">
                  Run Full Security Audit
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Edit Event Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl flex items-center gap-2">
                <Edit className="h-5 w-5 text-primary" /> Modify Event Details
              </DialogTitle>
              <DialogDescription>
                Update the official record for Event #{event.id}.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSaveEdit} className="space-y-6 py-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editName">Event Name</Label>
                  <Input 
                    id="editName" 
                    value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editCategory">Category</Label>
                    <Select 
                      value={editForm.category} 
                      onValueChange={v => setEditForm({...editForm, category: v})}
                    >
                      <SelectTrigger id="editCategory">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="music">Music</SelectItem>
                        <SelectItem value="tech">Technology</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="arts">Arts & Culture</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editVenue">Venue Name</Label>
                    <Input 
                      id="editVenue" 
                      value={editForm.venue} 
                      onChange={e => setEditForm({...editForm, venue: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editAddress">Address</Label>
                  <Input 
                    id="editAddress" 
                    value={editForm.address} 
                    onChange={e => setEditForm({...editForm, address: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editDesc">Full Description</Label>
                  <Textarea 
                    id="editDesc" 
                    value={editForm.description} 
                    onChange={e => setEditForm({...editForm, description: e.target.value})}
                    className="min-h-[120px]"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editStart">Start Date & Time</Label>
                    <Input 
                      id="editStart" 
                      type="datetime-local" 
                      value={editForm.startDate} 
                      onChange={e => setEditForm({...editForm, startDate: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editEnd">End Date & Time</Label>
                    <Input 
                      id="editEnd" 
                      type="datetime-local" 
                      value={editForm.endDate} 
                      onChange={e => setEditForm({...editForm, endDate: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editPrice">Ticket Price ($)</Label>
                    <Input 
                      id="editPrice" 
                      type="number" 
                      value={editForm.price} 
                      onChange={e => setEditForm({...editForm, price: parseFloat(e.target.value)})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editCap">Total Capacity</Label>
                    <Input 
                      id="editCap" 
                      type="number" 
                      value={editForm.totalCapacity} 
                      onChange={e => setEditForm({...editForm, totalCapacity: parseInt(e.target.value)})}
                      required
                    />
                  </div>
                </div>
              </div>
              <DialogFooter className="pt-4 border-t gap-2 sm:gap-0">
                <Button variant="outline" type="button" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving} className="bg-primary px-8">
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                  Synchronize Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardShell>
  )
}
