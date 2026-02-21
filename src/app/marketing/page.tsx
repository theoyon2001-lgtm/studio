
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Megaphone, Sparkles, Loader2, Copy, Send, Mail, Bell, MessageSquare } from "lucide-react"
import { generateMarketingContent, type MarketingContentOutput } from "@/ai/flows/marketing-content-flow"

export default function MarketingPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MarketingContentOutput | null>(null)
  
  const [formData, setFormData] = useState({
    eventName: "Tomorrowland 2024",
    eventType: "Music Festival",
    campaignGoal: "Increase early bird ticket sales by 25%",
    targetAudience: "Techno and EDM lovers aged 18-35 in Europe",
    contentType: "emailTemplate" as const,
    promoCodeDetails: "Use TICKET20 for 20% off until Friday"
  })

  async function handleGenerate() {
    setLoading(true)
    try {
      const output = await generateMarketingContent(formData)
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'emailTemplate': return <Mail className="h-5 w-5" />;
      case 'pushNotification': return <Bell className="h-5 w-5" />;
      case 'campaignMessage': return <MessageSquare className="h-5 w-5" />;
      default: return <Sparkles className="h-5 w-5" />;
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">AI Campaign Manager</h1>
            <p className="text-muted-foreground">Generate high-converting marketing content for your events.</p>
          </div>
          <Megaphone className="h-8 w-8 text-primary opacity-20" />
        </div>

        <div className="grid gap-6 md:grid-cols-5">
          <Card className="md:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Campaign Config</CardTitle>
              <CardDescription>Tell us about your event and goals.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Event Details</label>
                <Input 
                  placeholder="Event Name" 
                  value={formData.eventName} 
                  onChange={e => setFormData({...formData, eventName: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Campaign Goal</label>
                <Input 
                  placeholder="e.g. Sell out VIP tickets" 
                  value={formData.campaignGoal} 
                  onChange={e => setFormData({...formData, campaignGoal: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Target Audience</label>
                <Input 
                  placeholder="e.g. Local students" 
                  value={formData.targetAudience} 
                  onChange={e => setFormData({...formData, targetAudience: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Content Type</label>
                <Select 
                  value={formData.contentType} 
                  onValueChange={(v: any) => setFormData({...formData, contentType: v})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emailTemplate">Email Template</SelectItem>
                    <SelectItem value="pushNotification">Push Notification</SelectItem>
                    <SelectItem value="campaignMessage">Social Campaign Msg</SelectItem>
                    <SelectItem value="promoCode">Promo Announcement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleGenerate} 
                disabled={loading}
                className="w-full bg-accent hover:bg-accent/90 mt-4 text-white font-bold"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Generate Magic Content
              </Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 border-none shadow-sm min-h-[500px] flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50">
              <div className="flex items-center gap-2">
                {result ? getIcon(result.contentType) : <Sparkles className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg">Generated Content</CardTitle>
              </div>
              {result && (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result.generatedContent)}>
                    <Copy className="h-4 w-4 mr-2" /> Copy
                  </Button>
                  <Button size="sm">
                    <Send className="h-4 w-4 mr-2" /> Send Campaign
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-6 relative">
              {!result && !loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                  <Megaphone className="h-16 w-16 mb-4 opacity-5" />
                  <p>Your AI-generated marketing copy will appear here.</p>
                  <p className="text-sm">Select a content type and hit generate.</p>
                </div>
              )}
              
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 z-10">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="font-medium animate-pulse">Drafting your perfect campaign...</p>
                </div>
              )}

              {result && !loading && (
                <div className="prose prose-sm max-w-none whitespace-pre-wrap font-body text-slate-800 leading-relaxed">
                  {result.generatedContent}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
