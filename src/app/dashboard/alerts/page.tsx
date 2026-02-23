
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ShieldAlert, 
  ServerCrash, 
  Activity,
  Bell,
  Clock,
  Info,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function SystemAlertsPage() {
  const { toast } = useToast()
  const [issues, setIssues] = useState([
    {
      id: "ERR-992",
      title: "Payment Gateway Latency",
      description: "SSLCommerz is reporting 15s+ response times. Transactions are being queued. Customer checkout experience is degraded.",
      severity: "critical",
      time: "2m ago"
    },
    {
      id: "SEC-404",
      title: "Brute Force Attempt Detected",
      description: "Origin IP 103.2.3.1 has triggered 50+ failed login attempts in 60 seconds. IP has been temporarily throttled.",
      severity: "high",
      time: "15m ago"
    }
  ])

  const handleAcknowledge = (id: string) => {
    setIssues(prev => prev.filter(i => i.id !== id))
    toast({
      title: "Alert Acknowledged",
      description: "The issue has been logged and removed from active monitoring.",
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-rose-50 rounded-xl">
                <ShieldAlert className="h-6 w-6 text-rose-600" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">System warnings & issues</h1>
            </div>
            <p className="text-muted-foreground text-sm">Critical platform events requiring immediate administrator attention.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`px-3 py-1.5 border-rose-100 ${issues.length > 0 ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700 border-emerald-100"}`}>
              {issues.length > 0 ? (
                <><Activity className="h-4 w-4 mr-2" /> System Status: High Alert</>
              ) : (
                <><CheckCircle2 className="h-4 w-4 mr-2" /> System Status: Optimal</>
              )}
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {issues.length > 0 ? (
            issues.map((issue) => (
              <Card key={issue.id} className="border-none shadow-md overflow-hidden border-l-4 border-l-rose-600 bg-rose-50/30 rounded-xl animate-in slide-in-from-left duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-rose-100 rounded-xl text-rose-600">
                      {issue.severity === 'critical' ? <ServerCrash className="h-6 w-6" /> : <ShieldAlert className="h-6 w-6" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg text-rose-900">{issue.title}</h3>
                        <span className="text-xs font-bold text-rose-600 uppercase tracking-widest flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {issue.time}
                        </span>
                      </div>
                      <p className="text-sm text-rose-800 leading-relaxed italic">
                        {issue.description}
                      </p>
                      <div className="pt-4 flex gap-2">
                        <Button size="sm" variant="destructive" className="font-bold rounded-lg" onClick={() => handleAcknowledge(issue.id)}>Immediate Action</Button>
                        <Button size="sm" variant="outline" className="bg-white/50 font-bold border-rose-200 rounded-lg" onClick={() => handleAcknowledge(issue.id)}>Acknowledge</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 opacity-60">
              <CheckCircle2 className="h-16 w-16 text-emerald-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">No Active Incidents</h3>
              <p className="text-sm text-slate-500">All platform systems are running within normal parameters.</p>
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-sm bg-white overflow-hidden rounded-xl">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Node Connectivity</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">API Cluster</span>
                <Badge variant="outline" className="bg-orange-50 text-orange-700">Degraded</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Database Replica</span>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700">Healthy</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-slate-900 text-white rounded-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5 text-accent" /> Monitoring Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-400 leading-relaxed">
                Important platform warnings and active issues are surfaced here automatically. Intervention is required when an item appears in the incident queue.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
