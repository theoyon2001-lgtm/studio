
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ShieldAlert, ShieldCheck, Loader2, Search, Fingerprint, MapPin, ShoppingCart, User } from "lucide-react"
import { detectFraud, type FraudDetectionOutput } from "@/ai/flows/fraud-detection-flow"

export default function SecurityRisk() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<FraudDetectionOutput | null>(null)
  
  // Mock data for initial view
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
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Security & Risk Assessment</h1>
          <p className="text-muted-foreground">AI-powered fraud detection and suspicious activity monitoring.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Analysis Engine</CardTitle>
              <CardDescription>Enter user parameters to evaluate risk score.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2"><User className="h-4 w-4"/> User Activity Summary</label>
                <Textarea 
                  value={activity} 
                  onChange={(e) => setActivity(e.target.value)}
                  placeholder="Describe user activity logs..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2"><MapPin className="h-4 w-4"/> IP Logs</label>
                  <Input value={ipLogs} onChange={(e) => setIpLogs(e.target.value)} placeholder="IP list..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2"><Fingerprint className="h-4 w-4"/> Device Fingerprint</label>
                  <Input value={device} onChange={(e) => setDevice(e.target.value)} placeholder="Device info..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2"><ShoppingCart className="h-4 w-4"/> Purchasing Behavior</label>
                <Textarea value={behavior} onChange={(e) => setBehavior(e.target.value)} placeholder="Transaction history details..." />
              </div>
              <Button 
                onClick={handleDetect} 
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 mt-4"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ShieldAlert className="h-4 w-4 mr-2" />}
                Run Fraud Detection
              </Button>
            </CardContent>
          </Card>

          <Card className={`border-none shadow-sm transition-colors duration-500 ${result ? (result.isFraudulent ? 'bg-rose-50' : 'bg-emerald-50') : ''}`}>
            <CardHeader>
              <CardTitle>Result</CardTitle>
              <CardDescription>Evaluation based on AI behavioral analysis.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px]">
              {!result && !loading && (
                <div className="text-center text-muted-foreground">
                  <ShieldAlert className="h-16 w-16 mx-auto mb-4 opacity-10" />
                  <p>Run the analysis to see results.</p>
                </div>
              )}
              
              {loading && (
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <p className="font-medium">Evaluating behavioral patterns...</p>
                  <p className="text-sm text-muted-foreground">Checking across global risk databases.</p>
                </div>
              )}

              {result && !loading && (
                <div className="text-center w-full">
                  <div className={`mx-auto mb-6 p-4 rounded-full w-24 h-24 flex items-center justify-center ${result.isFraudulent ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {result.isFraudulent ? <ShieldAlert className="h-12 w-12" /> : <ShieldCheck className="h-12 w-12" />}
                  </div>
                  <h3 className={`text-2xl font-bold mb-2 ${result.isFraudulent ? 'text-rose-700' : 'text-emerald-700'}`}>
                    {result.isFraudulent ? "High Risk Detected" : "Low Risk / Safe"}
                  </h3>
                  <Badge variant={result.isFraudulent ? "destructive" : "default"} className="mb-6 h-6 px-4">
                    {result.isFraudulent ? "Potential Fraud" : "Verified User"}
                  </Badge>
                  <div className="bg-white/80 backdrop-blur rounded-xl p-6 text-left shadow-sm border border-black/5">
                    <p className="text-sm font-semibold mb-2">Analysis Reason:</p>
                    <p className="text-sm leading-relaxed text-slate-700">{result.reason}</p>
                  </div>
                  {result.isFraudulent && (
                    <div className="flex gap-2 mt-6 justify-center">
                      <Button variant="destructive" size="sm">Block User</Button>
                      <Button variant="outline" size="sm" className="bg-white">Flag for Manual Review</Button>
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
