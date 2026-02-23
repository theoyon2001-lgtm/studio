
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { 
  Star, 
  Plus, 
  Search, 
  Eye, 
  Edit3, 
  Trash2, 
  ArrowUp, 
  ArrowDown,
  LayoutGrid,
  Sparkles,
  Info,
  CheckCircle2,
  Loader2,
  Calendar
} from "lucide-react"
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
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Mock pool of available events to feature
const ALL_PLATFORM_EVENTS = [
  { id: "evt-101", name: "Summer Jazz Gala", organizer: "Blue Note", date: "Aug 12, 2024", image: "https://picsum.photos/seed/jazz/800/600" },
  { id: "evt-102", name: "Deep House Night", organizer: "Underground", date: "Sep 05, 2024", image: "https://picsum.photos/seed/house/800/600" },
  { id: "evt-103", name: "Tech Startup Pitch", organizer: "VC Hub", date: "Oct 20, 2024", image: "https://picsum.photos/seed/pitch/800/600" },
  { id: "evt-104", name: "Vegan Food Expo", organizer: "Green Plate", date: "Nov 15, 2024", image: "https://picsum.photos/seed/food/800/600" },
]

export default function FeaturedEventsPage() {
  const { toast } = useToast()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedEventId, setSelectedEventId] = useState("")
  
  const [featuredEvents, setFeaturedEvents] = useState([
    { 
      id: "1", 
      name: "Tomorrowland 2024", 
      organizer: "LiveNation", 
      priority: 1, 
      date: "July 15, 2024",
      image: "https://picsum.photos/seed/event1/800/600",
      status: "Approved",
      impressions: "124k",
      ctr: "8.2%"
    },
    { 
      id: "3", 
      name: "Indie Film Festival", 
      organizer: "ArtHouse Collective", 
      priority: 2, 
      date: "August 05, 2024",
      image: "https://picsum.photos/seed/event3/800/600",
      status: "Approved",
      impressions: "85k",
      ctr: "6.5%"
    },
    { 
      id: "5", 
      name: "Summer Food Expo", 
      organizer: "Gourmet Group", 
      priority: 3, 
      date: "June 20, 2024",
      image: "https://picsum.photos/seed/event5/800/600",
      status: "Approved",
      impressions: "92k",
      ctr: "7.1%"
    },
  ])

  const handleAddFeatured = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedEventId) return

    setIsSaving(true)
    const eventToFeature = ALL_PLATFORM_EVENTS.find(e => e.id === selectedEventId)

    setTimeout(() => {
      if (eventToFeature) {
        const newFeatured = {
          id: eventToFeature.id,
          name: eventToFeature.name,
          organizer: eventToFeature.organizer,
          priority: featuredEvents.length + 1,
          date: eventToFeature.date,
          image: eventToFeature.image,
          status: "Approved",
          impressions: "0",
          ctr: "0.0%"
        }
        setFeaturedEvents([...featuredEvents, newFeatured])
      }
      
      setIsSaving(false)
      setIsAddDialogOpen(false)
      setSelectedEventId("")
      
      toast({
        title: "Event Featured",
        description: "The selected event has been promoted to the homepage spotlights.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleRemove = (id: string, name: string) => {
    setFeaturedEvents(prev => prev.filter(event => event.id !== id))
    toast({
      title: "Removed from Featured",
      description: `${name} will no longer be highlighted on the front page.`,
      variant: "destructive",
    })
  }

  const handleMoveUp = (index: number) => {
    if (index === 0) return
    const newEvents = [...featuredEvents]
    const temp = newEvents[index]
    newEvents[index] = newEvents[index - 1]
    newEvents[index - 1] = temp
    setFeaturedEvents(newEvents)
    toast({
      title: "Priority Updated",
      description: "The display order has been adjusted.",
    })
  }

  const handleMoveDown = (index: number) => {
    if (index === featuredEvents.length - 1) return
    const newEvents = [...featuredEvents]
    const temp = newEvents[index]
    newEvents[index] = newEvents[index + 1]
    newEvents[index + 1] = temp
    setFeaturedEvents(newEvents)
    toast({
      title: "Priority Updated",
      description: "The display order has been adjusted.",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-accent rounded-xl">
                <Star className="h-6 w-6 text-white fill-white" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Featured Events</h1>
            </div>
            <p className="text-muted-foreground text-sm">Organize and prioritize the main attractions on your front page.</p>
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 shadow-lg shadow-primary/20"
              >
                <Plus className="h-4 w-4 mr-2" /> Feature New Event
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" /> Promote to Featured
                </DialogTitle>
                <DialogDescription>
                  Select an approved event to highlight at the top of the platform homepage.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddFeatured} className="space-y-6 py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventSelect">Select Event</Label>
                    <Select value={selectedEventId} onValueChange={setSelectedEventId}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Search available events..." />
                      </SelectTrigger>
                      <SelectContent>
                        {ALL_PLATFORM_EVENTS.map((evt) => (
                          <SelectItem key={evt.id} value={evt.id}>
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-10 rounded overflow-hidden relative">
                                <Image src={evt.image} alt={evt.name} fill className="object-cover" />
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-bold text-sm leading-tight">{evt.name}</span>
                                <span className="text-[10px] text-muted-foreground italic">by {evt.organizer}</span>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 leading-relaxed">
                      Featured events receive up to <strong>15x more impressions</strong>. Ensure the event banner is high resolution for best results.
                    </p>
                  </div>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" type="button" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSaving || !selectedEventId} className="bg-primary px-8">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                    Confirm Feature
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-800 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-medium opacity-80">Active Featured Slots</div>
                <LayoutGrid className="h-5 w-5 text-accent" />
              </div>
              <div className="text-3xl font-bold">{featuredEvents.length} / 6</div>
              <p className="text-xs mt-2 opacity-60">Optimized for maximum conversion.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-medium text-muted-foreground">Global CTR</div>
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div className="text-3xl font-bold text-slate-900">12.4%</div>
              <p className="text-xs mt-2 text-emerald-600 font-bold flex items-center gap-1">
                <ArrowUp className="h-3 w-3" /> 2.1% boost
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm font-medium text-muted-foreground">Total Impressions</div>
                <Info className="h-5 w-5 text-primary" />
              </div>
              <div className="text-3xl font-bold text-slate-900">301k</div>
              <p className="text-xs mt-2 text-muted-foreground italic">Past 24 hours</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-bold text-slate-900">Display Priority</h3>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Filter list..." className="pl-8 h-9 text-sm" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {featuredEvents.length > 0 ? (
              featuredEvents.map((event, index) => (
                <div 
                  key={event.id + index}
                  className={cn(
                    "group relative flex items-center gap-6 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:border-accent/20",
                    index === 0 && "border-l-4 border-l-accent"
                  )}
                >
                  <div className="flex flex-col items-center gap-1 text-slate-400">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 hover:bg-slate-100 hover:text-primary" 
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-bold text-slate-900">{index + 1}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 hover:bg-slate-100 hover:text-primary" 
                      onClick={() => handleMoveDown(index)}
                      disabled={index === featuredEvents.length - 1}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="relative h-24 w-40 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-200">
                    <Image 
                      src={event.image} 
                      alt={event.name} 
                      fill 
                      className="object-cover"
                    />
                    {index === 0 && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-accent text-white border-none shadow-sm text-[10px] h-5">TOP PICK</Badge>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg truncate">{event.name}</h4>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="font-medium text-primary">{event.organizer}</span>
                          <span className="text-slate-300">•</span>
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {event.date}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-6 pr-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Impressions</p>
                          <p className="font-bold text-slate-900">{event.impressions}</p>
                        </div>
                        <div className="text-right hidden sm:block">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTR</p>
                          <p className="font-bold text-emerald-600">{event.ctr}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pr-2">
                    <Button variant="ghost" size="icon" asChild title="View Details" className="h-10 w-10 text-slate-400 hover:text-primary hover:bg-slate-50">
                      <Link href={`/events/${event.id}`}>
                        <Eye className="h-5 w-5" />
                      </Link>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      title="Remove from Featured"
                      className="h-10 w-10 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      onClick={() => handleRemove(event.id, event.name)}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center bg-slate-50 border-2 border-dashed rounded-3xl">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-slate-200" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No Featured Highlights</h3>
                <p className="text-sm text-muted-foreground max-w-xs mt-2">
                  Highlight your best events to boost sales and platform visibility.
                </p>
                <Button className="mt-6 bg-primary font-bold" onClick={() => setIsAddDialogOpen(true)}>
                  Start Featuring Events
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
