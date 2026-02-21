"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Key, 
  Plus, 
  Trash2, 
  Copy, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Server,
  Loader2,
  Lock
} from "lucide-react"

export default function APIKeysPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [visibleKeys, setVisibleKeys] = useState<string[]>([])

  const [keys, setKeys] = useState([
    { id: "1", name: "Genkit AI Production", key: "sk_live_51Nabc...xyz789", service: "Google AI", lastUsed: "2 mins ago", status: "Active" },
    { id: "2", name: "Firebase Client SDK", key: "AIzaSyBxs...imzp2ZR", service: "Firebase", lastUsed: "Just now", status: "Active" },
    { id: "3", name: "Maps Integration", key: "map_key_9921...8821", service: "Google Maps", lastUsed: "1 day ago", status: "Inactive" },
  ])

  const toggleKeyVisibility = (id: string) => {
    setVisibleKeys(prev => 
      prev.includes(id) ? prev.filter(k => k !== id) : [...prev, id]
    )
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      description: "API Key copied to clipboard.",
    })
  }

  const handleCreate = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const newKey = {
        id: Math.random().toString(36).substr(2, 9),
        name: "New Integration Key",
        key: "sk_test_" + Math.random().toString(36).substr(2, 12),
        service: "General API",
        lastUsed: "Never",
        status: "Active"
      }
      setKeys([newKey, ...keys])
      toast({
        title: "Key Generated",
        description: "A new API credential has been added to the system.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleRevoke = (id: string) => {
    setKeys(keys.filter(k => k.id !== id))
    toast({
      variant: "destructive",
      title: "Key Revoked",
      description: "The credential has been permanently deactivated.",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Manage Third-party Integrations</h1>
            <p className="text-muted-foreground text-sm mt-1">Configure and monitor keys for SMS, Email, and Payment APIs used across TicketFlow.</p>
          </div>
          <Button onClick={handleCreate} disabled={loading} className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
            Register Integration API
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Credentials</div>
                <Key className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{keys.filter(k => k.status === 'Active').length}</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" /> Securely Vaulted
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Key Requests (24h)</div>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">System-wide calls</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Health Status</div>
                <Server className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">Healthy</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">All integrations active</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {keys.map((item) => (
            <Card key={item.id} className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 truncate">{item.name}</h3>
                      <Badge variant="outline" className="text-[10px] bg-slate-50 uppercase font-bold tracking-widest">{item.service}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 max-w-md">
                        <Input 
                          readOnly 
                          type={visibleKeys.includes(item.id) ? "text" : "password"} 
                          value={item.key} 
                          className="font-mono text-xs pr-24 bg-slate-50 border-slate-100"
                        />
                        <div className="absolute right-1 top-1 flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400"
                            onClick={() => toggleKeyVisibility(item.id)}
                          >
                            {visibleKeys.includes(item.id) ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400"
                            onClick={() => handleCopy(item.key)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 shrink-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Used</p>
                      <p className="text-sm font-medium text-slate-700">{item.lastUsed}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={item.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}>{item.status}</Badge>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                        onClick={() => handleRevoke(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-4 mb-10">
          <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
            <Lock className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-blue-900 text-sm">Integration Best Practices</h4>
            <p className="text-xs text-blue-700 leading-relaxed italic">
              Credential tokens for SMS, Email, and Payment APIs provide direct access to core business logic. Ensure that keys for production environments are never shared and are rotated periodically to maintain optimal platform security.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
