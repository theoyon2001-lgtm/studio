"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  ShieldCheck, 
  Lock, 
  ShieldX, 
  Zap, 
  RotateCcw, 
  History, 
  Bot, 
  Fingerprint, 
  AlertTriangle,
  Info,
  Globe,
  Ticket,
  Users,
  Undo2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const detectionLogs = [
  { 
    id: "DET-101", 
    type: "Rapid Booking", 
    target: "guest_user_882", 
    pattern: "15 tickets / 30s", 
    action: "Transaction Held",
    timing: "5 mins ago",
    status: "Flagged"
  },
  { 
    id: "DET-102", 
    type: "Duplicate Account", 
    target: "C-1024 / C-992", 
    pattern: "Shared Hardware Hash", 
    action: "Identity Challenge",
    timing: "12 mins ago",
    status: "Pending"
  },
  { 
    id: "DET-103", 
    type: "Abnormal Refund", 
    target: "emma.w@mail.com", 
    pattern: "8th request / 24h", 
    action: "Policy Override Block",
    timing: "45 mins ago",
    status: "Blocked"
  },
  { 
    id: "DET-104", 
    type: "Rapid Booking", 
    target: "bot_hunter_99", 
    pattern: "Automated API Script", 
    action: "IP Permanent Ban",
    timing: "2 hours ago",
    status: "Permanent"
  }
]

export default function BotProtectionPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [settings, setSettings] = useState({
    bookingMonitor: true,
    duplicateDetection: true,
    refundAudit: true,
    honeypotActive: true
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    toast({
      title: "Detection Rule Updated",
      description: `Intelligence parameters have been adjusted.`,
      className: "bg-blue-50 border-blue-200 text-blue-900",
    })
  }

  const handleResetCounters = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Intelligence Cache Reset",
        description: "Detection counters and temporary flags have been cleared.",
      })
    }, 1000)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-emerald-50 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">System defense tools: CAPTCHA Rate limiting Automatic blocking</h1>
            </div>
            <p className="text-muted-foreground text-sm">Monitor and manage platform intelligence for detecting rapid booking patterns, multi-account abuse, and refund fraud.</p>
          </div>
          <Button variant="outline" className="gap-2" onClick={handleResetCounters} disabled={loading}>
            <RotateCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Clear detection cache
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Booking Anomalies</div>
                <Ticket className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">12 Active</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> Real-time mitigation
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Duplicate Identified</div>
                <Users className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">142 Cases</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Device hash correlation</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Refund Flags</div>
                <Undo2 className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">8 Critical</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Policy violation rate: 0.2%</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">System Accuracy</div>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold text-emerald-600">99.8%</div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">Verified by human audit</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2 border-none shadow-sm h-fit">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg">Countermeasure Config</CardTitle>
              <CardDescription>Manage active detection layers and automated responses.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Ticket className="h-4 w-4 text-primary" />
                    <span className="font-bold text-sm">Rapid Booking Monitor</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Auto-hold high-velocity transactions.</p>
                </div>
                <Switch 
                  checked={settings.bookingMonitor} 
                  onCheckedChange={() => handleToggle('bookingMonitor')} 
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-orange-500" />
                    <span className="font-bold text-sm">Duplicate Detection</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Correlate device & browser fingerprints.</p>
                </div>
                <Switch 
                  checked={settings.duplicateDetection} 
                  onCheckedChange={() => handleToggle('duplicateDetection')} 
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Undo2 className="h-4 w-4 text-rose-500" />
                    <span className="font-bold text-sm">Refund Audit Bot</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Flag abnormal cancellation frequency.</p>
                </div>
                <Switch 
                  checked={settings.refundAudit} 
                  onCheckedChange={() => handleToggle('refundAudit')} 
                />
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <h4 className="text-xs font-bold text-blue-900 flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-3 w-3" /> Detection Sensitivity
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-blue-700">
                    <span>AI Confidence Threshold</span>
                    <span>High (Aggressive)</span>
                  </div>
                  <Progress value={85} className="h-1.5 bg-blue-200" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="border-b bg-slate-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Behavioral Detection Log</CardTitle>
                  <CardDescription>Real-time monitor of automated flags and blocks.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white gap-1 animate-pulse">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> Live Stream
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead>Detection Type</TableHead>
                    <TableHead>Target Entity</TableHead>
                    <TableHead>Pattern Found</TableHead>
                    <TableHead className="text-right">Action/Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {detectionLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50 transition-colors group">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{log.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-primary">{log.target}</span>
                          <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">{log.id}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-rose-600">{log.pattern}</span>
                          <span className="text-[10px] text-muted-foreground italic flex items-center gap-1">
                            <History className="h-2.5 w-2.5" /> {log.timing}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] font-medium text-slate-600">{log.action}</span>
                          <Badge variant="outline" className={`text-[9px] uppercase h-4 w-fit ${
                            log.status === 'Flagged' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                            log.status === 'Blocked' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                            log.status === 'Pending' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                            'bg-slate-50 text-slate-600 border-slate-200'
                          }`}>
                            {log.status}
                          </Badge>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <div className="p-4 bg-slate-50 border-t flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm text-primary">
                <Info className="h-4 w-4" />
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight italic uppercase tracking-widest font-bold">
                Detections are based on rolling window analysis. Rapid booking flags occur when transaction frequency exceeds 5 per minute per account. Abnormal refund requests are flagged when cancellation count exceeds 3 per month.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
