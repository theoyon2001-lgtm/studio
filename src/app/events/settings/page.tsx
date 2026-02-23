
"use client"

import { useState, useMemo } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { ScrollArea } from "@/components/ui/scroll-area"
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
  ClipboardList,
  Loader2,
  Undo2
} from "lucide-react"
import { cn } from "@/lib/utils"

// Professional mock data for events
const INITIAL_EVENTS = [
  { id: "482910", name: "Tomorrowland 2024", status: "Active", currentMax: 4 },
  { id: "992102", name: "Global Tech Summit", status: "Active", currentMax: 2 },
  { id: "110293", name: "Indie Film Festival", status: "Upcoming", currentMax: 10 },
  { id: "882104", name: "Summer Food Expo", status: "Active", currentMax: 5 },
  { id: "552918", name: "Rock Fest 2024", status: "Draft", currentMax: 8 },
]

// Default settings object
const DEFAULT_SETTINGS = {
  maxTicketsPerCustomer: 4,
  enableWaitlist: true,
  requireApproval: false,
  autoConfirm: true,
  termsAndConditions: "By registering, you agree to the platform's standard event policy. Tickets are non-refundable 48 hours prior to the event. Attendance is subject to venue rules and age restrictions."
}

export default function RegistrationSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEventId, setSelectedEventId] = useState<string>(INITIAL_EVENTS[0].id)

  // Manage settings per event (simulated state)
  const [settings, setSettings] = useState<Record<string, typeof DEFAULT_SETTINGS>>({
    "482910": { ...DEFAULT_SETTINGS },
    "992102": { ...DEFAULT_SETTINGS, maxTicketsPerCustomer: 2, autoConfirm: false },
    "110293": { ...DEFAULT_SETTINGS, enableWaitlist: false },
  })

  // Filtered events based on search
  const filteredEvents = useMemo(() => {
    return INITIAL_EVENTS.filter(e => 
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      e.id.includes(searchTerm)
    )
  }, [searchTerm])

  // Current active settings
  const currentSettings = settings[selectedEventId] || DEFAULT_SETTINGS

  const updateSetting = (key: keyof typeof DEFAULT_SETTINGS, value: any) => {
    setSettings(prev => ({
      ...prev,
      [selectedEventId]: {
        ...(prev[selectedEventId] || DEFAULT_SETTINGS),
        [key]: value
      }
    }))
  }

  const handleSave = () => {
    setLoading(true)
    // Simulate API persistence
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Configuration Synchronized",
        description: `Registration rules for ${INITIAL_EVENTS.find(e => e.id === selectedEventId)?.name} have been updated.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1200)
  }

  const handleReset = () => {
    setSettings(prev => ({
      ...prev,
      [selectedEventId]: { ...DEFAULT_SETTINGS }
    }))
    toast({
      description: "Settings reverted to platform defaults for this event.",
    })
  }

  const selectedEvent = INITIAL_EVENTS.find(e => e.id === selectedEventId)

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Settings2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-black font-headline tracking-tight text-primary">Registration Configuration</h1>
              <p className="text-muted-foreground text-sm">Fine-tune the booking logic, availability limits, and legal requirements per event.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 font-bold" onClick={handleReset}>
              <Undo2 className="h-4 w-4" /> Reset Defaults
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={loading} 
              className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-8 shadow-lg shadow-primary/20 gap-2"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar: Event Selection */}
          <Card className="lg:col-span-4 border-none shadow-sm bg-white overflow-hidden h-fit">
            <CardHeader className="bg-slate-50/50 border-b p-4 space-y-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">Event Registry</CardTitle>
                <Badge variant="outline" className="bg-white">{filteredEvents.length} Events</Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by ID or Name..." 
                  className="pl-9 h-10 bg-white border-slate-200 focus:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <div className="divide-y divide-slate-100">
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEventId(event.id)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 text-left transition-all group",
                          selectedEventId === event.id 
                            ? "bg-primary/5 border-r-4 border-primary" 
                            : "hover:bg-slate-50"
                        )}
                      >
                        <div className="flex flex-col gap-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              "text-sm font-bold truncate",
                              selectedEventId === event.id ? "text-primary" : "text-slate-900"
                            )}>
                              {event.name}
                            </span>
                            <span className="text-[10px] font-mono text-muted-foreground">#{event.id}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={cn(
                              "text-[9px] h-4 font-bold uppercase",
                              event.status === 'Active' ? "border-emerald-200 text-emerald-600 bg-emerald-50" : "border-slate-200 text-slate-500"
                            )}>
                              {event.status}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Users className="h-2.5 w-2.5" /> Limit: {event.currentMax}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className={cn(
                          "h-4 w-4 shrink-0 transition-transform",
                          selectedEventId === event.id ? "text-primary translate-x-1" : "text-slate-300 opacity-0 group-hover:opacity-100"
                        )} />
                      </button>
                    ))
                  ) : (
                    <div className="p-12 text-center flex flex-col items-center">
                      <Search className="h-8 w-8 text-slate-200 mb-2" />
                      <p className="text-sm text-muted-foreground font-medium">No events found</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Main Content: Settings Form */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="border-none shadow-lg bg-white overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between py-6 px-8">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-md">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Registration Logic</CardTitle>
                    <CardDescription>
                      Customizing rules for <span className="text-primary font-black uppercase">"{selectedEvent?.name}"</span>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                  <ShieldCheck className="h-4 w-4" /> Financial Integrity Verified
                </div>
              </CardHeader>
              <CardContent className="pt-8 px-8 space-y-10">
                {/* Rule: Max Tickets */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-5">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shadow-sm">
                      <Users className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="maxTickets" className="text-lg font-bold text-slate-900">Purchase Velocity Limit</Label>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Control the maximum number of tickets a single customer can secure. This helps prevent bulk scalping.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <Input 
                      id="maxTickets" 
                      type="number" 
                      min={1}
                      max={100}
                      className="w-24 h-12 text-center text-xl font-black text-primary border-2 focus:ring-primary" 
                      value={currentSettings.maxTicketsPerCustomer}
                      onChange={(e) => updateSetting('maxTicketsPerCustomer', parseInt(e.target.value) || 1)}
                    />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Qty</span>
                  </div>
                </div>

                {/* Toggles Grid */}
                <div className="grid gap-6 md:grid-cols-3">
                  {[
                    { 
                      id: "waitlist", 
                      label: "Enable Waitlist", 
                      desc: "Allow customers to join a queue once the primary seat allocation is exhausted.", 
                      key: "enableWaitlist",
                      icon: Clock,
                      color: "text-orange-600",
                      bg: "bg-orange-50"
                    },
                    { 
                      id: "approval", 
                      label: "Manual Review", 
                      desc: "Force administrative oversight for every registration. Status will be 'Pending' by default.", 
                      key: "requireApproval",
                      icon: ShieldCheck,
                      color: "text-blue-600",
                      bg: "bg-blue-50"
                    },
                    { 
                      id: "autoConfirm", 
                      label: "Instant Confirmation", 
                      desc: "Automatically finalize registration and issue tickets immediately after successful payment.", 
                      key: "autoConfirm",
                      icon: CheckCircle2,
                      color: "text-emerald-600",
                      bg: "bg-emerald-50"
                    },
                  ].map((item) => (
                    <div 
                      key={item.id} 
                      className={cn(
                        "flex flex-col justify-between p-5 rounded-2xl border transition-all h-full",
                        currentSettings[item.key as keyof typeof DEFAULT_SETTINGS] 
                          ? "bg-white border-slate-200 shadow-md ring-1 ring-slate-100" 
                          : "bg-slate-50/50 border-slate-100 opacity-80"
                      )}
                    >
                      <div className="space-y-3">
                        <div className={cn("p-2 rounded-lg w-fit shadow-sm", item.bg, item.color)}>
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <Label className="font-bold text-base block">{item.label}</Label>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                      <div className="pt-4 flex justify-end">
                        <Switch 
                          checked={!!currentSettings[item.key as keyof typeof DEFAULT_SETTINGS]} 
                          onCheckedChange={(checked) => updateSetting(item.key as keyof typeof DEFAULT_SETTINGS, checked)} 
                          className="data-[state=checked]:bg-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Terms & Conditions */}
                <div className="space-y-4 pt-6 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-900 text-white rounded-lg">
                        <ClipboardList className="h-5 w-5" />
                      </div>
                      <div>
                        <Label htmlFor="terms" className="text-lg font-bold text-slate-900 block">Registration Terms</Label>
                        <p className="text-xs text-muted-foreground">Specific legal constraints for this event.</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-bold text-[10px]">LEGAL ASSET</Badge>
                  </div>
                  <Textarea 
                    id="terms"
                    placeholder="Enter registration terms..."
                    className="min-h-[180px] leading-relaxed italic text-slate-700 bg-slate-50/30 border-slate-200 focus:bg-white transition-all"
                    value={currentSettings.termsAndConditions}
                    onChange={(e) => updateSetting('termsAndConditions', e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t flex flex-col sm:flex-row justify-between items-center px-8 py-6 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-full shadow-sm text-blue-600">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-tight">
                    Settings are applied <strong>instantly</strong> to all new registration attempts.<br/>
                    Existing confirmed bookings will not be retrospectively modified.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" className="text-primary font-bold text-xs" onClick={handleReset}>
                    Restore Event Defaults
                  </Button>
                  <Button onClick={handleSave} disabled={loading} className="px-8 shadow-md">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                    Confirm Configuration
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
