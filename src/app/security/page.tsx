"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  ShieldAlert, 
  ShieldCheck, 
  Loader2, 
  Fingerprint, 
  MapPin, 
  ShoppingCart, 
  User, 
  AlertTriangle, 
  Zap, 
  Bot, 
  History,
  Sparkles
} from "lucide-react"
import { detectFraud, type FraudDetectionOutput } from "@/ai/flows/fraud-detection-flow"
import Link from "next/link"

export default function SecurityRisk() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<FraudDetectionOutput | null>(null)
  
  // State for AI Analysis Engine
  const [activity, setActivity] = useState("User logged in 5 times from 3 different countries in the last hour. Multiple failed payment attempts with different credit cards.")
  const [ipLogs, setIpLogs] = useState("192.168.1.1, 45.23.11.2, 103.2.3.1 (VPN detected)")
  const [device, setDevice] = useState("Chrome/120.0.0.0 (Windows NT 10.0; Win64; x64)")
  const [behavior, setBehavior] = useState("High-value ticket purchases followed by immediate resale requests.")

  async function handleDetect() {
    setLoading(true)
    try {
      const output = await detectFraud({
        userActivity: activity,
        ipLogs: ipLogs,
        deviceFingerprints: device,
        purchasingBehaviors: behavior
      })
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Suspicious Activity Monitor</h1>
            <p className="text-muted-foreground">AI-driven fraud detection and behavioral risk profiling.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" className="font-bold">
              <Link href="/security/logs">View Activity Logs</Link>
            </Button>
            <Badge variant="outline" className="px-3 py-1 bg-rose-50 text-rose-700 border-rose-100 font-bold">
              <Zap className="h-3 w-3 mr-1 text-rose-600 fill-rose-600" /> System: High Alert
            </Badge>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Threats (24h)</div>
                <ShieldAlert className="h-4 w-4 text-rose-500" />
              </div>
              <div className="text-2xl font-bold">124</div>
              <p className="text-[10px] text-rose-600 mt-1 font-bold flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" /> +12% vs Average
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Blocks</div>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">42</div>
              <p className="text-[10px] text-muted-foreground mt-1">IP &amp; Account bans</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bot Detection</div>
                <Bot className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">99.8%</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold">Accuracy rate</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Auto-Resolution</div>
                <ShieldCheck className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-[10px] text-blue-200 mt-1">Mitigated by AI</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-10">
          {/* AI Analysis Engine */}
          <Card className="border-none shadow-sm h-full">
            <CardHeader className="border-b bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">AI Risk Profiler</CardTitle>
              </div>
              <CardDescription>Synthesize behavioral patterns to generate a risk score.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <User className="h-3 w-3 text-primary"/> User Activity Context
                </label>
                <Textarea 
                  value={activity} 
                  onChange={(e) => setActivity(e.target.value)}
                  placeholder="Describe logs..."
                  className="min-h-[80px] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-primary"/> IP Logs
                  </label>
                  <Input value={ipLogs} onChange={(e) => setIpLogs(e.target.value)} className="h-9 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                    <Fingerprint className="h-3 w-3 text-primary"/> Device Hash
                  </label>
                  <Input value={device} onChange={(e) => setDevice(e.target.value)} className="h-9 text-sm" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <ShoppingCart className="h-3 w-3 text-primary"/> Buying Behavior
                </label>
                <Textarea value={behavior} onChange={(e) => setBehavior(e.target.value)} className="min-h-[60px] text-sm" />
              </div>
              <Button 
                onClick={handleDetect} 
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 mt-2 font-bold"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ShieldAlert className="h-4 w-4 mr-2" />}
                Run Real-time Analysis
              </Button>
            </CardContent>
          </Card>

          {/* AI Result View */}
          <Card className={`border-none shadow-sm transition-all duration-500 overflow-hidden ${result ? (result.isFraudulent ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100') : 'bg-slate-50 border-dashed border-2'}`}>
            <CardHeader className="h-16 flex items-center justify-center border-b bg-white/50">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">Analysis Output</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] p-8">
              {!result && !loading && (
                <div className="text-center text-muted-foreground flex flex-col items-center">
                  <div className="p-6 bg-white rounded-full shadow-sm mb-4">
                    <History className="h-12 w-12 opacity-20" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Intelligence Idle</h3>
                  <p className="text-xs max-w-[200px]">Input user parameters to trigger the AI detection engine.</p>
                </div>
              )}
              
              {loading && (
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <p className="font-bold text-primary animate-pulse">Evaluating Behavioral Vectors...</p>
                  <p className="text-xs text-muted-foreground mt-2">Checking across cross-platform risk databases.</p>
                </div>
              )}

              {result && !loading && (
                <div className="text-center w-full">
                  <div className={`mx-auto mb-6 p-4 rounded-full w-20 h-20 flex items-center justify-center shadow-lg ${result.isFraudulent ? 'bg-white text-rose-600' : 'bg-white text-emerald-600'}`}>
                    {result.isFraudulent ? <ShieldAlert className="h-10 w-10" /> : <ShieldCheck className="h-10 w-10" />}
                  </div>
                  <h3 className={`text-2xl font-bold mb-1 ${result.isFraudulent ? 'text-rose-700' : 'text-emerald-700'}`}>
                    {result.isFraudulent ? "Potential Fraud Detected" : "Low Risk Profile"}
                  </h3>
                  <Badge variant={result.isFraudulent ? "destructive" : "default"} className="mb-6 px-4 py-1 uppercase tracking-tighter">
                    {result.isFraudulent ? "Flagged for Action" : "Verified Safe"}
                  </Badge>
                  <div className="bg-white/90 backdrop-blur rounded-xl p-5 text-left shadow-sm border border-black/5 max-h-[200px] overflow-auto">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Detection Reasoning:</p>
                    <p className="text-sm leading-relaxed text-slate-700 italic">"{result.reason}"</p>
                  </div>
                  {result.isFraudulent && (
                    <div className="flex gap-2 mt-6 justify-center">
                      <Button variant="destructive" size="sm" className="font-bold">Block Account</Button>
                      <Button variant="outline" size="sm" className="bg-white text-slate-700 font-bold border-slate-200">Flag for Review</Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
