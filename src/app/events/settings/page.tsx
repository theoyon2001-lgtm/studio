
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Settings2, 
  ShieldCheck, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Search,
  Save,
  ChevronRight,
  ClipboardList
} from "lucide-react"

export default function RegistrationSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [selectedEventId, setSelectedEventId] = useState<string | null>("1")

  // Mock events list
  const events = [
    { id: "1", name: "Tomorrowland 2024", status: "Active", currentMax: 4 },
    { id: "2", name: "Global Tech Summit", status: "Active", currentMax: 2 },
    { id: "3", name: "Indie Film Festival", status: "Active", currentMax: 10 },
  ]

  // Mock registration settings for the selected event
  const [settings, setSettings] = useState({
    maxTicketsPerCustomer: 4,
    enableWaitlist: true,
    requireApproval: false,
    autoConfirm: true,
    termsAndConditions: "By registering, you agree to the platform's standard event policy. Tickets are non-refundable 48 hours prior to the event."
  })

  const handleSave = () => {
    setLoading(true)
    // Simulate API save
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Settings Updated",
        description: "Registration configuration has been successfully saved for this event.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const selectedEvent = events.find(e => e.id === selectedEventId)

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Registration Configuration</h1>
            <p className="text-muted-foreground">Manage how customers interact with ticket booking and waitlists.</p>
          </div>
          <div className="p-2 bg-blue-50 rounded-xl">
            <Settings2 className="h-6 w-6 text-primary" />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sidebar: Event Selection */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Select Event</CardTitle>
                <div className="relative mt-2">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search active events..." className="pl-8 h-9 text-xs" />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {events.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEventId(event.id)}
                      className={`w-full flex items-center justify-between p-4 text-left transition-colors hover:bg-slate-50 ${selectedEventId === event.id ? 'bg-blue-50/50 border-r-4 border-primary' : ''}`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-slate-900">{event.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] py-0">{event.status}</Badge>
                          <span className="text-[10px] text-muted-foreground">Limit: {event.currentMax}</span>
                        </div>
                      </div>
                      <ChevronRight className={`h-4 w-4 transition-transform ${selectedEventId === event.id ? 'text-primary translate-x-1' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-accent text-white">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" /> Quick Info
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm opacity-90">
                Changes made here will take effect immediately for all new registrations. Existing bookings will not be affected.
              </CardContent>
            </Card>
          </div>

          {/* Main Content: Settings Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-lg bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Registration Rules</CardTitle>
                    <CardDescription>Configuring for <span className="text-primary font-bold">{selectedEvent?.name}</span></CardDescription>
                  </div>
                  <Button onClick={handleSave} disabled={loading} className="gap-2">
                    {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save Changes
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-8 space-y-8">
                {/* Rule: Max Tickets */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <Label htmlFor="maxTickets" className="text-base font-bold">Max Tickets per Customer</Label>
                      <p className="text-sm text-muted-foreground">Limit the number of tickets a single account can purchase.</p>
                    </div>
                  </div>
                  <Input 
                    id="maxTickets" 
                    type="number" 
                    className="w-24 text-center font-bold" 
                    value={settings.maxTicketsPerCustomer}
                    onChange={(e) => setSettings({...settings, maxTicketsPerCustomer: parseInt(e.target.value)})}
                  />
                </div>

                {/* Toggles */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                    <div className="flex flex-col gap-1">
                      <Label className="font-bold">Enable Waitlist</Label>
                      <p className="text-xs text-muted-foreground">Allow signups when sold out.</p>
                    </div>
                    <Switch 
                      checked={settings.enableWaitlist} 
                      onCheckedChange={(checked) => setSettings({...settings, enableWaitlist: checked})} 
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                    <div className="flex flex-col gap-1">
                      <Label className="font-bold">Require Approval</Label>
                      <p className="text-xs text-muted-foreground">Manually vet each registration.</p>
                    </div>
                    <Switch 
                      checked={settings.requireApproval} 
                      onCheckedChange={(checked) => setSettings({...settings, requireApproval: checked})} 
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                    <div className="flex flex-col gap-1">
                      <Label className="font-bold">Auto-Confirm</Label>
                      <p className="text-xs text-muted-foreground">Confirm after payment.</p>
                    </div>
                    <Switch 
                      checked={settings.autoConfirm} 
                      onCheckedChange={(checked) => setSettings({...settings, autoConfirm: checked})} 
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                      <CheckCircle2 className="h-4 w-4" /> System Optimized
                    </div>
                  </div>
                </div>

                {/* Terms & Conditions */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    <Label htmlFor="terms" className="text-base font-bold text-slate-800">Event-Specific Terms & Conditions</Label>
                  </div>
                  <Textarea 
                    id="terms"
                    placeholder="Enter registration terms..."
                    className="min-h-[150px] leading-relaxed italic"
                    value={settings.termsAndConditions}
                    onChange={(e) => setSettings({...settings, termsAndConditions: e.target.value})}
                  />
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t flex justify-between px-8 py-4">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Encrypted and Secure Configuration
                </span>
                <Button variant="ghost" size="sm" className="text-xs font-bold" onClick={() => {
                   setSettings({
                    maxTicketsPerCustomer: 4,
                    enableWaitlist: true,
                    requireApproval: false,
                    autoConfirm: true,
                    termsAndConditions: "By registering, you agree to the platform's standard event policy. Tickets are non-refundable 48 hours prior to the event."
                  })
                }}>
                  Reset to Defaults
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
