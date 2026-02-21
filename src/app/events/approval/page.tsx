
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
import { useToast } from "@/hooks/use-toast"
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Calendar, 
  MapPin, 
  AlertCircle,
  ThumbsUp,
  ThumbsDown
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function EventApprovalPage() {
  const { toast } = useToast()
  
  // Mock data for events pending approval
  const [pendingEvents, setPendingEvents] = useState([
    { 
      id: "2", 
      name: "Global Tech Summit", 
      organizer: "TechConf Global", 
      category: "Conference", 
      date: "Sept 10, 2024",
      venue: "Convention Center, SF",
      image: "https://picsum.photos/seed/event2/800/600",
      description: "A gathering of technology leaders to discuss the future of AI and sustainable tech."
    },
    { 
      id: "6", 
      name: "Underground Jazz Night", 
      organizer: "Blue Note Club", 
      category: "Music", 
      date: "June 15, 2024",
      venue: "The Cellar, London",
      image: "https://picsum.photos/seed/jazz/800/600",
      description: "Exclusive jazz performances in an intimate setting."
    },
    { 
      id: "7", 
      name: "Web3 Developers Hackathon", 
      organizer: "Chainlink Labs", 
      category: "Workshop", 
      date: "August 20, 2024",
      venue: "Digital Hub, Berlin",
      image: "https://picsum.photos/seed/crypto/800/600",
      description: "Build the next generation of decentralized applications."
    },
  ])

  const handleApprove = (id: string, name: string) => {
    setPendingEvents(prev => prev.filter(event => event.id !== id))
    toast({
      title: "Event Approved",
      description: `${name} has been moved to the public listings.`,
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  const handleReject = (id: string, name: string) => {
    setPendingEvents(prev => prev.filter(event => event.id !== id))
    toast({
      variant: "destructive",
      title: "Event Rejected",
      description: `${name} has been declined and the organizer will be notified.`,
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Approval Queue</h1>
            <p className="text-muted-foreground">Review and moderate new event submissions from organizers.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Waiting for Review</div>
                <Clock className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">{pendingEvents.length}</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Priority Checks</div>
                <AlertCircle className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">2</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Avg. Response Time</div>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">4.2h</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <CardTitle>Pending Submissions</CardTitle>
            <CardDescription>Carefully review each event's content before making a decision.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {pendingEvents.length > 0 ? (
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead className="w-[350px]">Event Submission</TableHead>
                    <TableHead>Location & Details</TableHead>
                    <TableHead>Organizer Info</TableHead>
                    <TableHead className="text-right">Decision</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingEvents.map((event) => (
                    <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                      <TableCell>
                        <div className="flex gap-4">
                          <div className="relative h-20 w-28 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100 border">
                            <Image 
                              src={event.image} 
                              alt={event.name} 
                              fill 
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-slate-900">{event.name}</span>
                            <span className="text-xs text-muted-foreground line-clamp-2 italic">
                              {event.description}
                            </span>
                            <Badge variant="outline" className="w-fit mt-1 text-[10px] uppercase font-bold tracking-wider">
                              {event.category}
                            </Badge>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-2 text-sm">
                          <span className="flex items-center gap-2 text-slate-700">
                            <Calendar className="h-4 w-4 text-primary" /> {event.date}
                          </span>
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" /> {event.venue}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">{event.organizer}</span>
                          <span className="text-xs text-blue-600 hover:underline cursor-pointer">View Profile</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-9 px-3 gap-2 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 border-emerald-200"
                            onClick={() => handleApprove(event.id, event.name)}
                          >
                            <ThumbsUp className="h-4 w-4" /> Approve
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-9 px-3 gap-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700 border-rose-200"
                            onClick={() => handleReject(event.id, event.name)}
                          >
                            <ThumbsDown className="h-4 w-4" /> Reject
                          </Button>
                          <Button variant="ghost" size="icon" asChild>
                            <Link href={`/events/${event.id}`}>
                              <Eye className="h-4 w-4 text-slate-400" />
                            </Link>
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
                  <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold">Queue is empty</h3>
                <p className="text-sm text-muted-foreground max-w-xs">
                  All event submissions have been reviewed. Good job!
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
