"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Camera, 
  CheckCircle2, 
  Loader2, 
  MapPin, 
  Save, 
  Fingerprint,
  Upload,
  X,
  Plus,
  Trash2,
  Ticket,
  Info,
  FileEdit
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface TicketType {
  id: string
  name: string
  price: string
  quantity: string
}

export default function CreateEventPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [isDrafting, setIsDrafting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    organizer: "",
    category: "",
    venue: "",
    description: "",
    bannerUrl: "",
    eventDate: "",
    registrationDeadline: "",
  })

  const [ticketTypes, setTicketTypes] = useState<TicketType[]>([
    { id: "1", name: "General Admission", price: "25", quantity: "100" }
  ])

  // Auto-generate Event ID on component mount
  useEffect(() => {
    const generatedId = Math.floor(100000 + Math.random() * 900000).toString();
    setFormData(prev => ({ ...prev, id: generatedId }));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, bannerUrl: reader.result as string }));
        toast({
          title: "Image Uploaded",
          description: "Local file has been processed for preview.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setFormData(prev => ({ ...prev, bannerUrl: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const addTicketType = () => {
    setTicketTypes([
      ...ticketTypes,
      { id: Math.random().toString(36).substr(2, 9), name: "", price: "", quantity: "" }
    ])
  }

  const removeTicketType = (id: string) => {
    if (ticketTypes.length === 1) {
      toast({
        title: "Action Restricted",
        description: "At least one ticket type is required for an event.",
        variant: "destructive"
      })
      return
    }
    setTicketTypes(ticketTypes.filter(t => t.id !== id))
  }

  const updateTicketType = (id: string, field: keyof TicketType, value: string) => {
    setTicketTypes(ticketTypes.map(t => t.id === id ? { ...t, [field]: value } : t))
  }

  async function handleSaveDraft() {
    setIsDrafting(true)
    // Simulate API call
    setTimeout(() => {
      setIsDrafting(false)
      toast({
        title: "Draft Saved Successfully",
        description: `Event "${formData.name || 'Untitled'}" has been added to your draft repository.`,
        className: "bg-[#1b2c48] text-white",
      })
      router.push("/events/drafts")
    }, 1000)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Event Created Successfully!",
        description: `Event #${formData.id}: ${formData.name} has been added and is pending review.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
      router.push("/events")
    }, 1500)
  }

  return (
    <DashboardShell>
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild className="rounded-full">
              <Link href="/events">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Create New Event</h1>
              <p className="text-muted-foreground text-sm">Launch a new event or save it for later review.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              type="submit" 
              form="event-form"
              disabled={loading || isDrafting}
              className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 shadow-lg shadow-primary/20"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
              Launch Event
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={handleSaveDraft}
              disabled={isDrafting || loading}
              className="h-11 px-6 bg-slate-100 hover:bg-slate-200 border-none font-semibold text-slate-900"
            >
              {isDrafting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Save as Draft
            </Button>
          </div>
        </div>

        <form id="event-form" onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <Card className="border-none shadow-sm">
              <CardHeader className="bg-slate-50/50 border-b">
                <div className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Basic Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="grid gap-6 pt-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="id" className="flex items-center gap-2">
                      <Fingerprint className="h-3 w-3" /> Event ID
                    </Label>
                    <Input 
                      id="id" 
                      value={formData.id}
                      readOnly
                      className="bg-slate-100 font-mono font-bold text-primary cursor-default"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="name">Event Name</Label>
                    <Input 
                      id="name" 
                      placeholder="e.g. Summer Music Festival" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="organizer">Organizer Name</Label>
                    <Input 
                      id="organizer" 
                      placeholder="e.g. LiveNation Events" 
                      required 
                      value={formData.organizer}
                      onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select onValueChange={(v) => setFormData({...formData, category: v})} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="music">Music</SelectItem>
                        <SelectItem value="tech">Technology</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="arts">Arts & Culture</SelectItem>
                        <SelectItem value="food">Food & Drink</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venue">Venue / Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="venue" 
                      placeholder="e.g. Madison Square Garden" 
                      className="pl-9" 
                      required 
                      value={formData.venue}
                      onChange={(e) => setFormData({...formData, venue: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Event Description</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Provide a detailed overview of what attendees can expect..." 
                    className="min-h-[120px]"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader className="bg-slate-50/50 border-b">
                <div className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Media & Branding</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="banner">Event Banner</Label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1">
                        <Input 
                          id="banner" 
                          placeholder="Paste image URL here..." 
                          value={formData.bannerUrl.startsWith('data:') ? 'Local file uploaded' : formData.bannerUrl}
                          onChange={(e) => setFormData({...formData, bannerUrl: e.target.value})}
                          disabled={formData.bannerUrl.startsWith('data:')}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          type="file"
                          accept="image/*"
                          className="hidden"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                        />
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="gap-2 shrink-0 h-10"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="h-4 w-4" /> Upload from Device
                        </Button>
                        {formData.bannerUrl && (
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            className="h-10 w-10 text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                            onClick={clearImage}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic">Preferred aspect ratio 16:9. Supports JPG, PNG and WebP.</p>
                  </div>

                  <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-dashed bg-slate-50 flex items-center justify-center group">
                    {formData.bannerUrl ? (
                      <img 
                        src={formData.bannerUrl} 
                        alt="Event Banner Preview" 
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                        <Camera className="h-12 w-12 opacity-20" />
                        <p className="text-sm font-medium">Image Preview Window</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/5 pointer-events-none" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader className="pt-6 px-6">
                <div className="flex items-center gap-2 mb-1">
                  <CalendarIcon className="h-5 w-5 text-slate-600" />
                  <CardTitle className="text-xl font-bold text-slate-900">Scheduling</CardTitle>
                </div>
                <CardDescription className="text-slate-500">
                  Set the dates and times for your event and registration period.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-8 pt-4 px-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-3">
                    <Label htmlFor="eventDate" className="font-bold text-sm text-slate-900">Event Start Date & Time</Label>
                    <div className="relative">
                      <Input 
                        id="eventDate" 
                        type="text" 
                        placeholder="Pick a date"
                        onFocus={(e) => (e.target.type = "datetime-local")}
                        onBlur={(e) => (e.target.type = "text")}
                        required 
                        value={formData.eventDate}
                        onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
                        className="h-12 bg-slate-50 border-slate-200 pr-10"
                      />
                      <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="registrationDeadline" className="font-bold text-sm text-slate-900">Registration Last Date</Label>
                    <div className="relative">
                      <Input 
                        id="registrationDeadline" 
                        type="text" 
                        placeholder="Pick a date"
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) => (e.target.type = "text")}
                        required 
                        value={formData.registrationDeadline}
                        onChange={(e) => setFormData({...formData, registrationDeadline: e.target.value})}
                        className="h-12 bg-slate-50 border-slate-200 pr-10"
                      />
                      <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                    <p className="text-xs text-slate-500">When will ticket sales close for this event?</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="pt-6 px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ticket className="h-5 w-5 text-slate-600" />
                    <CardTitle className="text-xl font-bold text-slate-900">Ticketing</CardTitle>
                  </div>
                  <Button 
                    type="button" 
                    className="h-10 bg-[#1b2c48] hover:bg-[#1b2c48]/90 text-white font-bold px-6 shadow-sm"
                    onClick={addTicketType}
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Ticket Type
                  </Button>
                </div>
                <CardDescription className="text-slate-500 mt-1">
                  Add different ticket types for your event.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4 px-6 pb-8">
                <div className="rounded-xl border border-slate-100 p-6 space-y-6">
                  {ticketTypes.map((ticket) => (
                    <div key={ticket.id} className="flex flex-col md:flex-row items-end gap-4 animate-in fade-in duration-300">
                      <div className="flex-1 w-full space-y-3">
                        <Label className="font-bold text-sm text-slate-900">Ticket Name</Label>
                        <Input 
                          placeholder="General Admission" 
                          value={ticket.name}
                          onChange={(e) => updateTicketType(ticket.id, "name", e.target.value)}
                          className="h-12 bg-slate-100 border-none placeholder:text-slate-400"
                        />
                      </div>
                      <div className="w-full md:w-32 space-y-3">
                        <Label className="font-bold text-sm text-slate-900">Price ($)</Label>
                        <Input 
                          type="number" 
                          placeholder="0" 
                          value={ticket.price}
                          onChange={(e) => updateTicketType(ticket.id, "price", e.target.value)}
                          className="h-12 bg-slate-100 border-none"
                        />
                      </div>
                      <div className="w-full md:w-48 space-y-3">
                        <Label className="font-bold text-sm text-slate-900">Quantity</Label>
                        <Input 
                          type="number" 
                          placeholder="0" 
                          value={ticket.quantity}
                          onChange={(e) => updateTicketType(ticket.id, "quantity", e.target.value)}
                          className="h-12 bg-slate-100 border-none"
                        />
                      </div>
                      <Button 
                        type="button" 
                        variant="destructive" 
                        size="icon" 
                        className="h-12 w-12 shrink-0 bg-rose-200 hover:bg-rose-300 text-rose-600 rounded-lg shadow-none"
                        onClick={() => removeTicketType(ticket.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-end gap-4 mt-4 mb-10">
              <Button variant="outline" asChild>
                <Link href="/events">Cancel</Link>
              </Button>
              <Button 
                type="button"
                variant="secondary"
                onClick={handleSaveDraft}
                className="h-11 px-8 bg-slate-100 hover:bg-slate-200 border-none font-semibold text-slate-900"
                disabled={loading || isDrafting}
              >
                {isDrafting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <FileEdit className="h-4 w-4 mr-2" />}
                Save as Draft
              </Button>
              <Button 
                type="submit" 
                className="bg-primary hover:bg-primary/90 px-8 h-11 font-bold"
                disabled={loading || isDrafting}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" /> Launching...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" /> Launch Event
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </DashboardShell>
  )
}
