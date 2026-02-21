
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { 
  Star, 
  Plus, 
  Search, 
  Eye, 
  Settings2, 
  Trash2, 
  ArrowUp, 
  ArrowDown,
  LayoutGrid,
  Sparkles,
  Info,
  CheckCircle2
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function FeaturedEventsPage() {
  const { toast } = useToast()
  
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

  const handleAdd = () => {
    const newId = (Math.random() * 1000).toFixed(0);
    const newEvent = {
      id: newId,
      name: "Dynamic Spotlight Event",
      organizer: "Internal Partner",
      priority: featuredEvents.length + 1,
      date: "TBD",
      image: `https://picsum.photos/seed/newfeat${newId}/800/600`,
      status: "Approved",
      impressions: "0",
      ctr: "0.0%"
    };
    setFeaturedEvents([...featuredEvents, newEvent]);
    toast({
      title: "Success",
      description: "A new event has been added to the featured highlights.",
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    });
  }

  const handleRemove = (id: string, name: string) => {
    setFeaturedEvents(prev => prev.filter(event => event.id !== id))
    toast({
      title: "Removed from Featured",
      description: `${name} will no longer be highlighted on the front page.`,
      variant: "destructive",
    })
  }

  const handleEdit = (name: string) => {
    toast({
      title: "Settings Opened",
      description: `Modifying display configurations for ${name}.`,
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
          <Button 
            className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 shadow-lg shadow-primary/20"
            onClick={handleAdd}
          >
            <Plus className="h-4 w-4 mr-2" /> Feature New Event
          </Button>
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
                  key={event.id}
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
                          <span>{event.date}</span>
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
                      title="Edit Settings" 
                      className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                      onClick={() => handleEdit(event.name)}
                    >
                      <Settings2 className="h-5 w-5" />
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
                <Button className="mt-6 bg-primary font-bold" onClick={handleAdd}>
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
