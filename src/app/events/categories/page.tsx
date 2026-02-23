"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { 
  Tag, 
  MapPin, 
  Plus, 
  Trash2, 
  Edit2, 
  Search, 
  ChevronRight,
  Hash,
  Building,
  Loader2,
  Save,
  CheckCircle2
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function CategoriesVenuesPage() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("categories")
  const [isSaving, setIsSaving] = useState(false)

  // Mock data for categories
  const [categories, setCategories] = useState([
    { id: "1", name: "Music Festival", slug: "music-festival", events: 12, description: "All electronic and live music events." },
    { id: "2", name: "Tech Conference", slug: "tech-conference", events: 8, description: "Professional technology and AI summits." },
    { id: "3", name: "Art Exhibition", slug: "art-exhibition", events: 5, description: "Galleries, showcases and creative arts." },
    { id: "4", name: "Sports", slug: "sports", events: 22, description: "Live sporting matches and tournaments." },
  ])

  // Mock data for venues
  const [venues, setVenues] = useState([
    { id: "1", name: "Madison Square Garden", address: "New York, NY", capacity: "20,000", contact: "info@msg.com" },
    { id: "2", name: "O2 Arena", address: "London, UK", capacity: "21,000", contact: "events@o2.co.uk" },
    { id: "3", name: "Convention Center", address: "San Francisco, CA", capacity: "5,000", contact: "sfcc@contact.com" },
  ])

  const [editingCategory, setEditingCategory] = useState<typeof categories[0] | null>(null)
  const [editingVenue, setEditingVenue] = useState<typeof venues[0] | null>(null)

  const handleDeleteCategory = (id: string, name: string) => {
    setCategories(categories.filter(c => c.id !== id))
    toast({
      title: "Category Deleted",
      description: `${name} has been removed from the platform.`,
      variant: "destructive",
    })
  }

  const handleDeleteVenue = (id: string, name: string) => {
    setVenues(venues.filter(v => v.id !== id))
    toast({
      title: "Venue Deleted",
      description: `${name} has been removed from the listings.`,
      variant: "destructive",
    })
  }

  const handleSaveCategoryEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCategory) return
    setIsSaving(true)
    setTimeout(() => {
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? editingCategory : c))
      setIsSaving(false)
      setEditingCategory(null)
      toast({
        title: "Category Updated",
        description: "The category changes have been saved.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleSaveVenueEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingVenue) return
    setIsSaving(true)
    setTimeout(() => {
      setVenues(prev => prev.map(v => v.id === editingVenue.id ? editingVenue : v))
      setIsSaving(false)
      setEditingVenue(null)
      toast({
        title: "Venue Updated",
        description: "The venue record has been updated successfully.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Success",
      description: "New category created and is now active.",
    })
  }

  const handleAddVenue = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Success",
      description: "Venue location added to the database.",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Content Infrastructure</h1>
          <p className="text-muted-foreground">Manage the foundational categories and venues that power TicketFlow events.</p>
        </div>

        <Tabs defaultValue="categories" className="w-full" onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-4">
            <TabsList className="bg-white border shadow-sm">
              <TabsTrigger value="categories" className="gap-2">
                <Tag className="h-4 w-4" /> Categories
              </TabsTrigger>
              <TabsTrigger value="venues" className="gap-2">
                <MapPin className="h-4 w-4" /> Venues
              </TabsTrigger>
            </TabsList>
            
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder={`Search ${activeTab}...`} className="pl-8 h-9 text-sm bg-white" />
            </div>
          </div>

          <TabsContent value="categories" className="mt-0 space-y-6">
            <div className="grid gap-6 md:grid-cols-5">
              <div className="md:col-span-3">
                <Card className="border-none shadow-sm overflow-hidden bg-white">
                  <CardHeader className="border-b bg-slate-50/50">
                    <CardTitle className="text-lg">Active Categories</CardTitle>
                    <CardDescription>Primary groupings for event discovery.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Category Name</TableHead>
                          <TableHead>Slug</TableHead>
                          <TableHead>Events</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {categories.map((cat) => (
                          <TableRow key={cat.id} className="group">
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-900">{cat.name}</span>
                                <span className="text-xs text-muted-foreground line-clamp-1 italic">{cat.description}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <code className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">/{cat.slug}</code>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm font-medium">{cat.events}</span>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-slate-400 hover:text-blue-600"
                                  onClick={() => setEditingCategory(cat)}
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-slate-400 hover:text-rose-600"
                                  onClick={() => handleDeleteCategory(cat.id, cat.name)}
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
              </div>

              <div className="md:col-span-2">
                <Card className="border-none shadow-sm bg-white sticky top-24">
                  <CardHeader className="bg-primary text-white rounded-t-xl">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Plus className="h-5 w-5" /> New Category
                    </CardTitle>
                    <CardDescription className="text-blue-100">Add a global classification for events.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <form onSubmit={handleAddCategory} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="catName">Display Name</Label>
                        <Input id="catName" placeholder="e.g. Virtual Reality" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="catSlug">URL Slug</Label>
                        <div className="relative">
                          <Hash className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                          <Input id="catSlug" placeholder="virtual-reality" className="pl-9" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="catDesc">Description (Optional)</Label>
                        <Textarea id="catDesc" placeholder="Brief summary of what this category covers..." className="h-20" />
                      </div>
                      <Button type="submit" className="w-full font-bold">Create Category</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="venues" className="mt-0 space-y-6">
            <div className="grid gap-6 md:grid-cols-5">
              <div className="md:col-span-3">
                <Card className="border-none shadow-sm overflow-hidden bg-white">
                  <CardHeader className="border-b bg-slate-50/50">
                    <CardTitle className="text-lg">Verified Venues</CardTitle>
                    <CardDescription>Managed physical locations available for events.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Venue Name</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {venues.map((venue) => (
                          <TableRow key={venue.id} className="group">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                                  <Building className="h-4 w-4" />
                                </div>
                                <div className="flex flex-col">
                                  <span className="font-bold text-slate-900">{venue.name}</span>
                                  <span className="text-xs text-muted-foreground">{venue.address}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-xs font-semibold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                                {venue.capacity}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className="text-xs text-slate-600">{venue.contact}</span>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-slate-400 hover:text-blue-600"
                                  onClick={() => setEditingVenue(venue)}
                                >
                                  <Edit2 className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-slate-400 hover:text-rose-600"
                                  onClick={() => handleDeleteVenue(venue.id, venue.name)}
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
              </div>

              <div className="md:col-span-2">
                <Card className="border-none shadow-sm bg-white sticky top-24">
                  <CardHeader className="bg-accent text-white rounded-t-xl">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-5 w-5" /> Add Location
                    </CardTitle>
                    <CardDescription className="text-orange-50">Register a new physical venue.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <form onSubmit={handleAddVenue} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="vName">Venue Name</Label>
                        <Input id="vName" placeholder="e.g. Grand City Hall" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vAddress">Full Address</Label>
                        <Input id="vAddress" placeholder="123 Event Lane, City, Country" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="vCap">Capacity</Label>
                          <Input id="vCap" type="number" placeholder="500" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="vContact">Primary Email</Label>
                          <Input id="vContact" type="email" placeholder="contact@venue.com" required />
                        </div>
                      </div>
                      <Button type="submit" className="w-full font-bold bg-accent hover:bg-accent/90 text-white">
                        Register Venue
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Edit Category Dialog */}
        <Dialog open={!!editingCategory} onOpenChange={open => !open && setEditingCategory(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-primary" /> Edit Category
              </DialogTitle>
              <DialogDescription>
                Update the metadata for the "{editingCategory?.name}" category.
              </DialogDescription>
            </DialogHeader>
            {editingCategory && (
              <form onSubmit={handleSaveCategoryEdit} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="editCatName">Display Name</Label>
                  <Input 
                    id="editCatName" 
                    value={editingCategory.name} 
                    onChange={e => setEditingCategory({...editingCategory, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editCatSlug">URL Slug</Label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input 
                      id="editCatSlug" 
                      value={editingCategory.slug} 
                      onChange={e => setEditingCategory({...editingCategory, slug: e.target.value})}
                      className="pl-9"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editCatDesc">Description</Label>
                  <Textarea 
                    id="editCatDesc" 
                    value={editingCategory.description} 
                    onChange={e => setEditingCategory({...editingCategory, description: e.target.value})}
                    className="h-24"
                  />
                </div>
                <DialogFooter className="pt-4 border-t gap-2 sm:gap-0">
                  <Button variant="outline" type="button" onClick={() => setEditingCategory(null)}>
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

        {/* Edit Venue Dialog */}
        <Dialog open={!!editingVenue} onOpenChange={open => !open && setEditingVenue(null)}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" /> Edit Venue Record
              </DialogTitle>
              <DialogDescription>
                Update the contact and capacity details for {editingVenue?.name}.
              </DialogDescription>
            </DialogHeader>
            {editingVenue && (
              <form onSubmit={handleSaveVenueEdit} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="editVName">Venue Name</Label>
                  <Input 
                    id="editVName" 
                    value={editingVenue.name} 
                    onChange={e => setEditingVenue({...editingVenue, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editVAddress">Full Address</Label>
                  <Input 
                    id="editVAddress" 
                    value={editingVenue.address} 
                    onChange={e => setEditingVenue({...editingVenue, address: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editVCap">Capacity</Label>
                    <Input 
                      id="editVCap" 
                      value={editingVenue.capacity} 
                      onChange={e => setEditingVenue({...editingVenue, capacity: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="editVContact">Contact Email</Label>
                    <Input 
                      id="editVContact" 
                      type="email" 
                      value={editingVenue.contact} 
                      onChange={e => setEditingVenue({...editingVenue, contact: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <DialogFooter className="pt-4 border-t gap-2 sm:gap-0">
                  <Button variant="outline" type="button" onClick={() => setEditingVenue(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSaving} className="bg-accent hover:bg-accent/90 text-white px-8">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                    Update Venue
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
