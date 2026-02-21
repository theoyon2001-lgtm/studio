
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
  Info
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function FeaturedEventsPage() {
  const { toast } = useToast()
  
  // Mock data for featured events
  const [featuredEvents, setFeaturedEvents] = useState([
    { 
      id: "1", 
      name: "Tomorrowland 2024", 
      organizer: "LiveNation", 
      priority: 1, 
      date: "July 15, 2024",
      image: "https://picsum.photos/seed/event1/800/600",
      status: "Approved"
    },
    { 
      id: "3", 
      name: "Indie Film Festival", 
      organizer: "ArtHouse Collective", 
      priority: 2, 
      date: "August 05, 2024",
      image: "https://picsum.photos/seed/event3/800/600",
      status: "Approved"
    },
    { 
      id: "5", 
      name: "Summer Food Expo", 
      organizer: "Gourmet Group", 
      priority: 3, 
      date: "June 20, 2024",
      image: "https://picsum.photos/seed/event5/800/600",
      status: "Approved"
    },
  ])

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
  }

  const handleMoveDown = (index: number) => {
    if (index === featuredEvents.length - 1) return
    const newEvents = [...featuredEvents]
    const temp = newEvents[index]
    newEvents[index] = newEvents[index + 1]
    newEvents[index + 1] = temp
    setFeaturedEvents(newEvents)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary flex items-center gap-2">
              <Star className="h-8 w-8 text-accent fill-accent" /> Featured Events
            </h1>
            <p className="text-muted-foreground italic">Highlight the most important events on the platform's landing page.</p>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-white font-bold gap-2">
            <Plus className="h-4 w-4" /> Feature New Event
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium opacity-80">Active Featured</div>
                <LayoutGrid className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">{featuredEvents.length} / 6 Slots</div>
              <p className="text-[10px] mt-2 opacity-60">Maximized visibility for these events.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Click-Through Rate</div>
                <Sparkles className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">12.4%</div>
              <p className="text-[10px] mt-2 text-emerald-600 font-bold">+2.1% from last week</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Avg. Boost</div>
                <Info className="h-4 w-4 text-primary" />
              </div>
              <div className="text-2xl font-bold">4.5x</div>
              <p className="text-[10px] mt-2 text-muted-foreground italic">Sales multiplier for featured items.</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Display Order</CardTitle>
                <CardDescription>Drag and drop or use arrows to manage priority on the homepage.</CardDescription>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search featured list..." className="pl-8 h-9" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {featuredEvents.length > 0 ? (
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="w-[80px] text-center">Order</TableHead>
                    <TableHead className="w-[350px]">Event Details</TableHead>
                    <TableHead>Organizer</TableHead>
                    <TableHead>Event Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {featuredEvents.map((event, index) => (
                    <TableRow key={event.id} className="group hover:bg-slate-50/50 transition-colors">
                      <TableCell className="text-center font-bold text-primary">
                        <div className="flex flex-col items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6" 
                            onClick={() => handleMoveUp(index)}
                            disabled={index === 0}
                          >
                            <ArrowUp className="h-3 w-3" />
                          </Button>
                          <span className="text-lg">{index + 1}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6" 
                            onClick={() => handleMoveDown(index)}
                            disabled={index === featuredEvents.length - 1}
                          >
                            <ArrowDown className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <div className="relative h-16 w-24 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100 border">
                            <Image 
                              src={event.image} 
                              alt={event.name} 
                              fill 
                              className="object-cover"
                            />
                            <div className="absolute top-1 right-1">
                              <Badge className="bg-accent h-4 w-4 p-0 flex items-center justify-center rounded-full">
                                <Star className="h-2 w-2 fill-white" />
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900">{event.name}</span>
                            <span className="text-xs text-muted-foreground italic">ID: {event.id}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-medium">{event.organizer}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-slate-600">{event.date}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" asChild title="View Details">
                            <Link href={`/events/${event.id}`}>
                              <Eye className="h-4 w-4 text-slate-400" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="icon" title="Edit Priority/Settings">
                            <Settings2 className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            title="Remove from Featured"
                            onClick={() => handleRemove(event.id, event.name)}
                          >
                            <Trash2 className="h-4 w-4 text-rose-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold">No featured events</h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Your homepage looks a bit empty. Feature some events to attract more customers.
                </p>
                <Button className="mt-6 bg-primary font-bold">
                  Feature Your First Event
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
