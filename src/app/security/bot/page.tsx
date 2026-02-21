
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
  Globe
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const defenseLogs = [
  { 
    id: "DEF-101", 
    ip: "103.2.3.1", 
    action: "Automatic Block", 
    trigger: "Bot Pattern Detected", 
    method: "AI Behavior Analysis",
    timing: "5 mins ago",
    status: "Active"
  },
  { 
    id: "DEF-102", 
    ip: "45.23.11.2", 
    action: "Rate Limited", 
    trigger: "Request Spike", 
    method: "Throttle (60s)",
    timing: "12 mins ago",
    status: "Expired"
  },
  { 
    id: "DEF-103", 
    ip: "192.168.1.102", 
    action: "CAPTCHA Challenge", 
    trigger: "Suspicious Form Fill", 
    method: "Honeypot Logic",
    timing: "45 mins ago",
    status: "Passed"
  },
  { 
    id: "DEF-104", 
    ip: "172.16.0.5", 
    action: "IP Ban", 
    trigger: "Known Scraper DB", 
    method: "Global Blacklist",
    timing: "2 hours ago",
    status: "Permanent"
  }
]

export default function BotProtectionPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [settings, setSettings] = useState({
    captchaEnabled: true,
    rateLimitEnabled: true,
    autoBlockBots: true,
    honeypotActive: true
  })

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    toast({
      title: "Defense Rule Updated",
      description: `System security posture has been adjusted.`,
      className: "bg-blue-50 border-blue-200 text-blue-900",
    })
  }

  const handleFlushCache = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Defense Cache Flushed",
        description: "Rate limit counters and temporary blocks have been reset.",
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
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">System Defense Tools</h1>
            </div>
            <p className="text-muted-foreground text-sm">Configure automated countermeasures for bot protection, rate limiting, and CAPTCHA enforcement.</p>
          </div>
          <Button variant="outline" className="gap-2" onClick={handleFlushCache} disabled={loading}>
            <RotateCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Flush Defense Cache
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Blocked Bots (24h)</div>
                <Bot className="h-4 w-4 text-rose-500" />
              </div>
              <div className="text-2xl font-bold">1,402</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> +12.4% effectiveness
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rate Limit Hits</div>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">452</div>
              <p className="text-[10px] text-orange-600 mt-1 font-medium">Temporary throttles active</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">CAPTCHA Success</div>
                <Lock className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">99.8%</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Valid user verification</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Defense Health</div>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold text-emerald-600">Optimal</div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">Real-time sync active</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2 border-none shadow-sm h-fit">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg">Countermeasure Config</CardTitle>
              <CardDescription>Manage active defense layers and automation rules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-primary" />
                    <span className="font-bold text-sm">CAPTCHA Enforcement</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Require verification for high-risk actions.</p>
                </div>
                <Switch 
                  checked={settings.captchaEnabled} 
                  onCheckedChange={() => handleToggle('captchaEnabled')} 
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-orange-500" />
                    <span className="font-bold text-sm">Rate Limiting</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Throttle excessive requests per IP.</p>
                </div>
                <Switch 
                  checked={settings.rateLimitEnabled} 
                  onCheckedChange={() => handleToggle('rateLimitEnabled')} 
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <ShieldX className="h-4 w-4 text-rose-500" />
                    <span className="font-bold text-sm">Automatic Blocking</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Ban IPs matching known bot signatures.</p>
                </div>
                <Switch 
                  checked={settings.autoBlockBots} 
                  onCheckedChange={() => handleToggle('autoBlockBots')} 
                />
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <h4 className="text-xs font-bold text-blue-900 flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-3 w-3" /> Security Alert Threshold
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-blue-700">
                    <span>Sensitivity Level</span>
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
                  <CardTitle className="text-lg">Live Defense Log</CardTitle>
                  <CardDescription>Real-time monitor of automated blocking actions.</CardDescription>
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
                    <TableHead>Target IP</TableHead>
                    <TableHead>Action Taken</TableHead>
                    <TableHead>Reasoning</TableHead>
                    <TableHead className="text-right">Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {defenseLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-slate-50 transition-colors group">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-xs font-mono font-bold text-slate-900">{log.ip}</code>
                          <Globe className="h-3 w-3 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-slate-700">{log.action}</span>
                          <Badge variant="outline" className={`text-[9px] uppercase h-4 w-fit ${
                            log.status === 'Active' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                            log.status === 'Passed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            'bg-slate-50 text-slate-600 border-slate-200'
                          }`}>
                            {log.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-primary">{log.trigger}</span>
                          <span className="text-[10px] text-muted-foreground italic">{log.method}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                          <History className="h-3 w-3" /> {log.timing}
                        </span>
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
                Automatic blocks are temporary (24h) unless flagged for permanent ban. AI analysis patterns are synchronized globally every 15 minutes.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
