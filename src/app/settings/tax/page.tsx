"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  CreditCard, 
  ShieldCheck, 
  Save, 
  Settings2, 
  Smartphone, 
  Globe, 
  Lock, 
  Key, 
  Terminal,
  CheckCircle2,
  Clock,
  Info
} from "lucide-react"

export default function PaymentProvidersPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSave = (provider: string) => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Configuration Saved",
        description: `${provider} credentials have been updated and validated.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Payment Providers</h1>
            <p className="text-muted-foreground text-sm mt-1">Configure and manage regional payment gateways: SSLCommerz, uddokta pay, and bKash.</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-2xl">
            <CreditCard className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">SSLCommerz</div>
                <Badge className="bg-emerald-500 text-[10px] h-5">Active</Badge>
              </div>
              <div className="text-xl font-bold">Standard Store</div>
              <p className="text-[10px] text-muted-foreground mt-1">Primary Gateway</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">bKash</div>
                <Badge className="bg-emerald-500 text-[10px] h-5">Active</Badge>
              </div>
              <div className="text-xl font-bold">Checkout (API)</div>
              <p className="text-[10px] text-muted-foreground mt-1">Mobile Financial Service</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">uddokta pay</div>
                <Badge variant="secondary" className="text-[10px] h-5">Config Pending</Badge>
              </div>
              <div className="text-xl font-bold text-slate-400">Not Integrated</div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">Setup required</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="sslcommerz" className="w-full">
          <TabsList className="bg-white border shadow-sm h-12 p-1 gap-1">
            <TabsTrigger value="sslcommerz" className="gap-2 px-6">
              <Globe className="h-4 w-4" /> SSLCommerz
            </TabsTrigger>
            <TabsTrigger value="uddoktapay" className="gap-2 px-6">
              <Terminal className="h-4 w-4" /> uddokta pay
            </TabsTrigger>
            <TabsTrigger value="bkash" className="gap-2 px-6">
              <Smartphone className="h-4 w-4" /> bKash
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sslcommerz" className="mt-6">
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle>SSLCommerz Configuration</CardTitle>
                <CardDescription>Primary payment gateway for international and local card payments.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="font-bold">Store ID</Label>
                    <Input placeholder="Enter SSLCommerz Store ID" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Store Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input type="password" placeholder="••••••••••••" className="pl-9" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl border bg-slate-50/30">
                  <div className="space-y-0.5">
                    <Label className="font-bold">Sandbox Mode</Label>
                    <p className="text-xs text-muted-foreground italic">Use test environment for verifying transactions.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 justify-between px-8 py-4">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Securely stored in encrypted vault.
                </p>
                <Button onClick={() => handleSave('SSLCommerz')} disabled={loading} className="gap-2">
                  {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save SSLCommerz Settings
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="uddoktapay" className="mt-6">
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle>uddokta pay API Configuration</CardTitle>
                <CardDescription>Configure regional payment automation for Bangladesh.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label className="font-bold">API Key</Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Enter uddokta pay API Key" className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-bold">Webhook Secret</Label>
                  <Input placeholder="Enter Webhook Secret for validation" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl border bg-slate-50/30">
                  <div className="space-y-0.5">
                    <Label className="font-bold">Provider Active</Label>
                    <p className="text-xs text-muted-foreground italic">Enable uddokta pay as a checkout option.</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 justify-between px-8 py-4">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> API keys are write-only for administrators.
                </p>
                <Button onClick={() => handleSave('uddokta pay')} disabled={loading} className="gap-2">
                  {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save API Configuration
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="bkash" className="mt-6">
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle>bKash Merchant Settings</CardTitle>
                <CardDescription>Direct mobile financial service integration for rapid checkout.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="font-bold">App Key</Label>
                    <Input placeholder="Enter bKash App Key" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">App Secret</Label>
                    <Input type="password" placeholder="••••••••••••" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Username</Label>
                    <Input placeholder="Merchant Username" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Password</Label>
                    <Input type="password" placeholder="Merchant Password" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 justify-between px-8 py-4">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Payment flows follow bKash V2.0 protocols.
                </p>
                <Button onClick={() => handleSave('bKash')} disabled={loading} className="gap-2">
                  {loading ? <Clock className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save bKash Credentials
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-start gap-4 mb-10">
          <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600 shrink-0">
            <Info className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900">Integration Guidelines</h4>
            <p className="text-sm text-blue-700 leading-relaxed italic">
              All payment providers must be configured with their respective production or sandbox credentials to appear at checkout. SSLCommerz is required for card processing, while bKash and uddokta pay serve as mobile-first payment options for specific markets.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
