
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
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
  DollarSign, 
  Info, 
  Loader2, 
  MapPin, 
  Save, 
  Users,
  Fingerprint
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function CreateEventPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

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
    price: "",
    totalSeats: "",
  })

  // Auto-generate Event ID on component mount
  useEffect(() => {
    const generatedId = Math.floor(100000 + Math.random() * 900000).toString();
    setFormData(prev => ({ ...prev, id: generatedId }));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Event Created Successfully!",
        description: `Event #${formData.id}: ${formData.name} has been added and is pending review.`,
      })
      router.push("/events")
    }, 1500)
  }

  return (
    <DashboardShell>
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/events">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Create New Event</h1>
            <p className="text-muted-foreground">Fill in the details below to launch your event on TicketFlow.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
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
                    <Label htmlFor="banner">Event Banner URL</Label>
                    <Input 
                      id="banner" 
                      placeholder="https://example.com/banner.jpg" 
                      required 
                      value={formData.bannerUrl}
                      onChange={(e) => setFormData({...formData, bannerUrl: e.target.value})}
                    />
                  </div>
                  {formData.bannerUrl && (
                    <div className="relative aspect-video rounded-xl overflow-hidden border bg-slate-100 flex items-center justify-center">
                      <img 
                        src={formData.bannerUrl} 
                        alt="Preview" 
                        className="object-cover w-full h-full"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                        <Camera className="h-12 w-12" />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-none shadow-sm">
                <CardHeader className="bg-slate-50/50 border-b">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Scheduling</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4 pt-6">
                  <div className="space-y-2">
                    <Label htmlFor="eventDate">Event Start Date & Time</Label>
                    <Input 
                      id="eventDate" 
                      type="datetime-local" 
                      required 
                      value={formData.eventDate}
                      onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="registrationDeadline">Registration Last Date</Label>
                    <Input 
                      id="registrationDeadline" 
                      type="date" 
                      required 
                      value={formData.registrationDeadline}
                      onChange={(e) => setFormData({...formData, registrationDeadline: e.target.value})}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader className="bg-slate-50/50 border-b">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Pricing & Capacity</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4 pt-6">
                  <div className="space-y-2">
                    <Label htmlFor="price">Ticket Amount ($)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="price" 
                        type="number" 
                        placeholder="0.00" 
                        className="pl-9" 
                        required 
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="seats">Total Seat Number (Optional)</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="seats" 
                        type="number" 
                        placeholder="Unlimited" 
                        className="pl-9" 
                        value={formData.totalSeats}
                        onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex items-center justify-end gap-4 mt-4 mb-10">
              <Button variant="outline" asChild>
                <Link href="/events">Cancel</Link>
              </Button>
              <Button 
                type="submit" 
                className="bg-primary hover:bg-primary/90 px-8"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" /> Creating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" /> Launch Event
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
