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
  FileEdit, 
  Eye, 
  Trash2, 
  Send, 
  Calendar, 
  MapPin, 
  Clock,
  Loader2,
  FileText
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

const initialDrafts = [
  { 
    id: "D-482910", 
    name: "Upcoming Winter Gala", 
    organizer: "Helping Hands", 
    category: "Gala", 
    date: "Dec 15, 2024",
    venue: "Grand Ballroom",
    image: "https://picsum.photos/seed/draft1/800/600",
    lastModified: "2h ago"
  },
  { 
    id: "D-992102", 
    name: "AI & Future Summit", 
    organizer: "TechConf Global", 
    category: "Conference", 
    date: "Nov 10, 2024",
    venue: "Innovation Hub",
    image: "https://picsum.photos/seed/draft2/800/600",
    lastModified: "1 day ago"
  },
  { 
    id: "D-110293", 
    name: "Street Art Showcase", 
    organizer: "Urban Collective", 
    category: "Arts", 
    date: "Oct 05, 2024",
    venue: "East Side Gallery",
    image: "https://picsum.photos/seed/draft3/800/600",
    lastModified: "3 days ago"
  },
]

export default function DraftEventsPage() {
  const { toast } = useToast()
  const [drafts, setDrafts] = useState(initialDrafts)
  const [searchTerm, setSearchTerm] = useState("")
  const [isPublishing, setIsPublishing] = useState<string | null>(null)

  const handlePublish = (id: string, name: string) => {
    setIsPublishing(id)
    setTimeout(() => {
      setDrafts(prev => prev.filter(d => d.id !== id))
      setIsPublishing(null)
      toast({
        title: "Event Published",
        description: `"${name}" has been moved to the approval queue.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1200)
  }

  const handleDelete = (id: string, name: string) => {
    setDrafts(prev => prev.filter(d => d.id !== id))
    toast({
      title: "Draft Deleted",
      description: `"${name}" has been removed.`,
      variant: "destructive"
    })
  }

  const filteredDrafts = drafts.filter(evt => 
    evt.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    evt.organizer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Draft Events</h1>
            <p className="text-muted-foreground text-sm">Manage your unpublished events. Review and refine before going live.</p>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white font-bold">
            <Link href="/events/create">
              <FileEdit className="h-4 w-4 mr-2" /> Create New Draft
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Active Drafts</div>
              <div className="text-2xl font-bold">{drafts.length}</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-muted-foreground">Last Modified</div>
              <div className="text-2xl font-bold text-blue-600">
                {drafts.length > 0 ? drafts[0].lastModified : "N/A"}
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-blue-100">Ready to Publish</div>
              <div className="text-2xl font-bold">All Good</div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>Draft Repository</CardTitle>
                <CardDescription>Review and publish your event configurations.</CardDescription>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search drafts..." 
                  className="pl-8 h-9" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-[300px]">Draft Details</TableHead>
                  <TableHead>Target Date & Venue</TableHead>
                  <TableHead>Last Edited</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrafts.length > 0 ? (
                  filteredDrafts.map((draft) => (
                    <TableRow key={draft.id} className="hover:bg-slate-50/50 transition-colors group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-16 rounded overflow-hidden flex-shrink-0 bg-slate-100 border">
                            <Image 
                              src={draft.image} 
                              alt={draft.name} 
                              fill 
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-slate-900 truncate">{draft.name}</span>
                            <span className="text-xs text-muted-foreground truncate">by {draft.organizer}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col text-sm">
                          <span className="flex items-center gap-1.5 text-slate-700">
                            <Calendar className="h-3 w-3 text-primary" /> {draft.date}
                          </span>
                          <span className="flex items-center gap-1.5 text-muted-foreground text-xs mt-1">
                            <MapPin className="h-3 w-3" /> {draft.venue}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> {draft.lastModified}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 gap-1.5 text-primary border-primary/20 hover:bg-primary/5"
                            onClick={() => handlePublish(draft.id, draft.name)}
                            disabled={isPublishing === draft.id}
                          >
                            {isPublishing === draft.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Send className="h-3.5 w-3.5" />
                            )}
                            Publish
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400" asChild>
                            <Link href={`/events/create?id=${draft.id}`}>
                              <FileEdit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                            onClick={() => handleDelete(draft.id, draft.name)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-32 text-center">
                      <div className="flex flex-col items-center justify-center text-muted-foreground">
                        <FileText className="h-8 w-8 mb-2 opacity-20" />
                        <p className="text-sm">No draft events found.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
