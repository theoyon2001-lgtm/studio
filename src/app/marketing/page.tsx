"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Megaphone, Sparkles, Loader2, Copy, Send, Mail, Bell, MessageSquare, Smartphone, Users } from "lucide-react"
import { generateMarketingContent, type MarketingContentOutput } from "@/ai/flows/marketing-content-flow"
import { useToast } from "@/hooks/use-toast"

export default function MarketingPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [launching, setLaunching] = useState(false)
  const [result, setResult] = useState<MarketingContentOutput | null>(null)
  
  const [formData, setFormData] = useState({
    eventName: "Tomorrowland 2024",
    eventType: "Music Festival",
    campaignGoal: "Increase early bird ticket sales by 25%",
    targetAudience: "Techno and EDM lovers aged 18-35 in Europe",
    contentType: "emailTemplate" as "emailTemplate" | "pushNotification" | "campaignMessage" | "promoCode" | "sms",
    promoCodeDetails: "Use TICKET20 for 20% off until Friday",
    targetSegment: "all"
  })

  async function handleGenerate() {
    setLoading(true)
    try {
      const output = await generateMarketingContent(formData)
      setResult(output)
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate marketing content. Please try again.",
      })
    } finally {
      setLoading(false)
    }
  }

  async function handleLaunch() {
    setLaunching(true)
    // Simulate campaign launch
    setTimeout(() => {
      setLaunching(false)
      toast({
        title: "Campaign Launched",
        description: `Successfully initiated ${formData.contentType} campaign for segment: ${formData.targetSegment}.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 2000)
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'emailTemplate': return <Mail className="h-5 w-5" />;
      case 'pushNotification': return <Bell className="h-5 w-5" />;
      case 'sms': return <Smartphone className="h-5 w-5" />;
      case 'campaignMessage': return <MessageSquare className="h-5 w-5" />;
      default: return <Sparkles className="h-5 w-5" />;
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Campaign Manager</h1>
            <p className="text-muted-foreground">Launch marketing campaigns: Email, SMS, and Push Notifications targeted by segmentation.</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Megaphone className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2 border-none shadow-sm h-fit">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Campaign Parameters</CardTitle>
              <CardDescription>Configure targeting and delivery channels.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" /> Target Segment
                </label>
                <Select 
                  value={formData.targetSegment} 
                  onValueChange={(v) => setFormData({...formData, targetSegment: v})}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select segment..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Customers</SelectItem>
                    <SelectItem value="vip">VIP Customers (LTV &gt; $1000)</SelectItem>
                    <SelectItem value="new">New Customers (Joined &lt; 30d)</SelectItem>
                    <SelectItem value="inactive">Inactive (No purchase &gt; 90d)</SelectItem>
                    <SelectItem value="event-leads">Event Lead List</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Campaign Channel</label>
                <Select 
                  value={formData.contentType} 
                  onValueChange={(v: any) => setFormData({...formData, contentType: v})}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emailTemplate">Email Campaign</SelectItem>
                    <SelectItem value="sms">SMS Campaign</SelectItem>
                    <SelectItem value="pushNotification">Push Notification</SelectItem>
                    <SelectItem value="campaignMessage">Social/General Message</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Event Context</label>
                <Input 
                  className="h-11"
                  placeholder="Event Name" 
                  value={formData.eventName} 
                  onChange={e => setFormData({...formData, eventName: e.target.value})} 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Campaign Goal</label>
                <Input 
                  className="h-11"
                  placeholder="e.g. Sell out VIP tickets" 
                  value={formData.campaignGoal} 
                  onChange={e => setFormData({...formData, campaignGoal: e.target.value})} 
                />
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <Button 
                  onClick={handleGenerate} 
                  disabled={loading}
                  variant="outline"
                  className="w-full h-11 font-bold border-primary/20 hover:bg-primary/5 text-primary"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                  Generate AI Content
                </Button>
                <Button 
                  onClick={handleLaunch}
                  disabled={!result || launching}
                  className="w-full h-11 bg-accent hover:bg-accent/90 text-white font-bold shadow-lg shadow-accent/20"
                >
                  {launching ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
                  Launch Campaign
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm flex flex-col min-h-[600px]">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 h-16 shrink-0">
              <div className="flex items-center gap-2">
                {result ? getIcon(result.contentType) : <Sparkles className="h-5 w-5 text-muted-foreground" />}
                <CardTitle className="text-lg">Draft Review</CardTitle>
              </div>
              {result && (
                <Button variant="ghost" size="sm" className="h-8 text-xs font-bold" onClick={() => {
                  navigator.clipboard.writeText(result.generatedContent);
                  toast({ description: "Content copied to clipboard" });
                }}>
                  <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy
                </Button>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-8 relative overflow-auto">
              {!result && !loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground p-12 text-center">
                  <div className="p-6 bg-slate-50 rounded-full mb-6">
                    <Megaphone className="h-16 w-16 opacity-10" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Ready to Launch?</h3>
                  <p className="max-w-[280px]">Configure your campaign parameters and generate content to begin.</p>
                </div>
              )}
              
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-10">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="font-bold text-primary animate-pulse">Drafting your perfect message...</p>
                </div>
              )}

              {result && !loading && (
                <div className="space-y-6">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Target Summary</p>
                    <p className="text-sm text-blue-900 font-medium">
                      Sending <span className="font-bold">{formData.contentType}</span> to <span className="font-bold">{formData.targetSegment}</span> segment.
                    </p>
                  </div>
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap font-body text-slate-800 leading-relaxed bg-white p-6 rounded-xl border border-slate-100 shadow-sm min-h-[300px]">
                    {result.generatedContent}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
