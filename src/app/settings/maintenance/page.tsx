"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  ShieldAlert, 
  ShieldCheck, 
  Settings2, 
  Clock, 
  Save, 
  AlertTriangle, 
  Eye, 
  Info,
  Lock,
  Unlock,
  Loader2
} from "lucide-react"

export default function MaintenanceModePage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [formData, setFormData] = useState({
    message: "TicketFlow is currently undergoing scheduled maintenance. We'll be back online shortly!",
    estimatedReturn: "2024-12-31T12:00",
    allowAdminBypass: true
  })

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Maintenance Status Synchronized",
        description: `Maintenance mode is now ${isActive ? 'ACTIVE' : 'INACTIVE'} globally.`,
        className: isActive ? "bg-rose-50 border-rose-200 text-rose-900" : "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1500)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Maintenance & Availability</h1>
            <p className="text-muted-foreground text-sm mt-1">Control public access to the platform during upgrades or critical system fixes.</p>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={loading}
            className={`h-11 px-8 font-bold shadow-lg ${isActive ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-200' : 'bg-primary hover:bg-primary/90 shadow-primary/20'}`}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Apply Status Changes
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className={`border-none shadow-lg transition-all duration-500 ${isActive ? 'ring-2 ring-rose-500 bg-rose-50/10' : 'bg-white'}`}>
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isActive ? <Lock className="h-5 w-5 text-rose-600" /> : <Unlock className="h-5 w-5 text-emerald-600" />}
                    <CardTitle className="text-lg">Public Access Control</CardTitle>
                  </div>
                  <Switch 
                    checked={isActive} 
                    onCheckedChange={setIsActive} 
                    className="data-[state=checked]:bg-rose-600"
                  />
                </div>
                <CardDescription>
                  When enabled, all non-admin users will see a maintenance screen.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label className="font-bold">Maintenance Message</Label>
                  <Textarea 
                    value={formData.message} 
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Enter the message users will see..."
                    className="min-h-[120px] bg-white"
                  />
                  <p className="text-[10px] text-muted-foreground italic">Explain the reason for downtime to keep users informed.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="font-bold">Estimated Return</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type="datetime-local" 
                        value={formData.estimatedReturn} 
                        onChange={(e) => setFormData({...formData, estimatedReturn: e.target.value})}
                        className="pl-9 bg-white"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-end">
                    <div className="flex items-center justify-between p-3 rounded-lg border bg-slate-50/50">
                      <div className="space-y-0.5">
                        <Label className="text-xs font-bold">Admin Bypass</Label>
                        <p className="text-[10px] text-muted-foreground">Admins can still see the site.</p>
                      </div>
                      <Switch 
                        checked={formData.allowAdminBypass} 
                        onCheckedChange={(v) => setFormData({...formData, allowAdminBypass: v})} 
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 px-8 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-blue-600" />
                  <span className="text-xs text-muted-foreground">Admin access is never disabled.</span>
                </div>
                {isActive && (
                  <Badge variant="destructive" className="animate-pulse">SYSTEM LOCKED</Badge>
                )}
              </CardFooter>
            </Card>

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-2 bg-white rounded-lg shadow-sm text-amber-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-amber-900 text-sm">Critical Warning</h4>
                <p className="text-xs text-amber-700 leading-relaxed">
                  Activating maintenance mode will immediately disconnect all active customer sessions and block new ticket purchases. Ensure all payment webhooks are finished before locking the platform.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-slate-900 text-white overflow-hidden">
              <CardHeader className="bg-white/5 border-b border-white/10">
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <Eye className="h-4 w-4 text-accent" /> Public Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-8 flex flex-col items-center text-center p-8">
                <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                  <Settings2 className="h-8 w-8 text-accent animate-spin-slow" />
                </div>
                <h3 className="text-xl font-bold mb-3">Under Maintenance</h3>
                <p className="text-sm text-slate-400 leading-relaxed italic mb-6">
                  "{formData.message}"
                </p>
                <div className="pt-6 border-t border-white/10 w-full">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Expected back by</p>
                  <p className="text-sm font-medium text-accent">
                    {new Date(formData.estimatedReturn).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" /> Strategy Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  1. <strong>Communication:</strong> Always inform organizers via the broadcast tool before enabling maintenance mode.
                </p>
                <p>
                  2. <strong>Timing:</strong> Schedule downtime during off-peak hours (typically 2 AM - 4 AM local time) to minimize revenue impact.
                </p>
                <p>
                  3. <strong>SEO:</strong> The system automatically sends a 503 Service Unavailable header to search engines to prevent de-indexing during maintenance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
