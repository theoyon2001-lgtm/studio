
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Search, 
  Globe, 
  Share2, 
  FileCode, 
  Save, 
  CheckCircle2, 
  Loader2, 
  Info,
  ExternalLink,
  Smartphone,
  Monitor,
  Eye
} from "lucide-react"

export default function SEOSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "SEO Configuration Updated",
        description: "Meta tags and Open Graph settings have been successfully synchronized.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Search Engine Visibility</h1>
            <p className="text-muted-foreground text-sm mt-1">Optimize how TicketFlow appears in Google search results and social media shares.</p>
          </div>
          <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90 font-bold h-11 px-6 shadow-lg shadow-primary/20">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Save SEO Changes
          </Button>
        </div>

        <Tabs defaultValue="meta" className="w-full">
          <TabsList className="bg-white border shadow-sm h-12 p-1 gap-1">
            <TabsTrigger value="meta" className="gap-2 px-6">
              <Globe className="h-4 w-4" /> Global Meta Tags
            </TabsTrigger>
            <TabsTrigger value="og" className="gap-2 px-6">
              <Share2 className="h-4 w-4" /> Open Graph (Social)
            </TabsTrigger>
            <TabsTrigger value="sitemap" className="gap-2 px-6">
              <FileCode className="h-4 w-4" /> Sitemap & Robots
            </TabsTrigger>
          </TabsList>

          <TabsContent value="meta" className="mt-6 space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-none shadow-sm bg-white">
                  <CardHeader className="border-b bg-slate-50/50">
                    <CardTitle className="text-lg">Primary Metadata</CardTitle>
                    <CardDescription>Default tags for the platform homepage and general sections.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Global Meta Title</Label>
                      <Input id="title" defaultValue="TicketFlow | The World's Premier Ticketing Platform" />
                      <p className="text-[10px] text-muted-foreground italic">Recommended length: 50-60 characters.</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="desc">Global Meta Description</Label>
                      <Textarea 
                        id="desc" 
                        placeholder="Enter a compelling summary of your platform..."
                        className="h-24"
                        defaultValue="Discover, book, and manage tickets for the world's most exciting events. From music festivals to tech conferences, TicketFlow is your gateway to unforgettable experiences."
                      />
                      <p className="text-[10px] text-muted-foreground italic">Recommended length: 150-160 characters.</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="keywords">Keywords (Comma separated)</Label>
                      <Input id="keywords" placeholder="tickets, events, concerts, festivals, conferences" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-1">
                <Card className="border-none shadow-sm bg-slate-900 text-white overflow-hidden h-full">
                  <CardHeader className="bg-white/5 border-b border-white/10">
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                      <Eye className="h-4 w-4 text-accent" /> Search Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="p-4 bg-white rounded-lg text-slate-900">
                      <p className="text-[#1a0dab] text-lg hover:underline cursor-pointer font-medium mb-1 truncate">
                        TicketFlow | The World's Premier Ticketing Platform
                      </p>
                      <p className="text-[#006621] text-sm mb-1">https://ticketflow.com</p>
                      <p className="text-[#4d5156] text-xs line-clamp-2">
                        Discover, book, and manage tickets for the world's most exciting events. From music festivals to tech conferences, TicketFlow is your gateway...
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Mobile Performance</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Smartphone className="h-4 w-4 text-emerald-400" />
                          <span className="text-[10px]">Mobile Ready</span>
                        </div>
                        <Badge className="bg-emerald-500 text-[10px]">Optimal</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="og" className="mt-6 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Social Sharing (Open Graph)</CardTitle>
                <CardDescription>Control how your website appears on Facebook, Twitter (X), and LinkedIn.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>OG Title</Label>
                      <Input defaultValue="TicketFlow - Experience the Best Events" />
                    </div>
                    <div className="space-y-2">
                      <Label>OG Image URL</Label>
                      <Input placeholder="https://ticketflow.com/og-image.jpg" />
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
                      <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <p className="text-xs text-blue-700 leading-relaxed">
                        Open Graph tags help social media crawlers understand your content. Ensure images are at least 1200x630px for best display.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <Label>Visual Mockup</Label>
                    <div className="aspect-[1.91/1] bg-slate-100 rounded-xl border-2 border-dashed flex items-center justify-center relative overflow-hidden group">
                      <img 
                        src="https://picsum.photos/seed/seo/1200/630" 
                        className="object-cover w-full h-full opacity-50 group-hover:scale-105 transition-transform duration-500" 
                        alt="OG Preview"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 backdrop-blur-sm text-white">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-accent">TicketFlow.com</p>
                        <p className="text-sm font-bold truncate">TicketFlow - Experience the Best Events</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sitemap" className="mt-6 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-none shadow-sm bg-white">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="text-lg">Dynamic Sitemap</CardTitle>
                  <CardDescription>Automatically notify search engines of new events.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border bg-emerald-50/30 border-emerald-100">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-emerald-900">Auto-ping Google</p>
                      <p className="text-[10px] text-emerald-700">Submit sitemap on new event creation.</p>
                    </div>
                    <Badge className="bg-emerald-500">Active</Badge>
                  </div>
                  <div className="space-y-2">
                    <Label>Sitemap URL</Label>
                    <div className="flex gap-2">
                      <Input value="https://ticketflow.com/sitemap.xml" readOnly className="bg-slate-50 font-mono text-xs" />
                      <Button variant="outline" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm bg-white">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="text-lg">Robots.txt Control</CardTitle>
                  <CardDescription>Direct search bots on which paths to crawl.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <Textarea 
                    className="font-mono text-xs h-32 leading-relaxed"
                    defaultValue={`User-agent: *
Disallow: /admin/
Disallow: /api/
Allow: /events/
Allow: /organizers/

Sitemap: https://ticketflow.com/sitemap.xml`}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-4 mb-10">
          <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900 text-sm">SEO Health Status</h4>
            <p className="text-xs text-blue-700 leading-relaxed">
              Platform indexing is currently <strong>Optimal</strong>. All meta tags are present across 1,284 event pages. Last sitemap crawl: <span className="font-medium">2 hours ago</span>.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
