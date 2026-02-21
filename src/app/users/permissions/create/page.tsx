
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  Plus, 
  ShieldCheck, 
  Lock, 
  Users, 
  Layers,
  Save,
  Loader2,
  Info,
  ShieldAlert
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"

export default function CreateCustomRolePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    level: "limited",
    status: "active"
  })

  const [modules, setModules] = useState([
    { name: "User Management", enabled: true },
    { name: "Event Management", enabled: true },
    { name: "Finance", enabled: false },
    { name: "Reports", enabled: true },
    { name: "Marketing", enabled: false },
    { name: "System Settings", enabled: false },
  ])

  const handleToggleModule = (index: number) => {
    const newModules = [...modules]
    newModules[index].enabled = !newModules[index].enabled
    setModules(newModules)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    // Simulate creation
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Role Created",
        description: `Custom role "${formData.name}" has been added to the registry.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
      router.push("/users/permissions")
    }, 1500)
  }

  return (
    <DashboardShell>
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/users/permissions">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Create Custom Role</h1>
            <p className="text-muted-foreground">Define a new functional identity with specific cluster access.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-6">
              <Card className="border-none shadow-sm">
                <CardHeader className="bg-slate-50/50 border-b">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Role Identity</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="roleName">Role Display Name</Label>
                    <Input 
                      id="roleName" 
                      placeholder="e.g. Regional Event Auditor" 
                      required 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roleDesc">Scope Description</Label>
                    <Textarea 
                      id="roleDesc" 
                      placeholder="Clearly define the responsibilities of this role..." 
                      className="min-h-[100px]"
                      required
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader className="bg-slate-50/50 border-b">
                  <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Module Accessibility</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-6">Select which functional modules this role can interact with initially.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {modules.map((mod, i) => (
                      <div 
                        key={mod.name} 
                        className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${mod.enabled ? 'bg-blue-50/30 border-blue-100' : 'bg-slate-50/50 border-slate-100'}`}
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox 
                            id={`mod-${i}`} 
                            checked={mod.enabled} 
                            onCheckedChange={() => handleToggleModule(i)}
                          />
                          <Label htmlFor={`mod-${i}`} className="text-sm font-bold cursor-pointer">{mod.name}</Label>
                        </div>
                        {mod.enabled ? (
                          <Badge className="bg-blue-500 text-[10px] h-4">ENABLED</Badge>
                        ) : (
                          <Badge variant="outline" className="text-[10px] h-4 opacity-50">LOCKED</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-none shadow-sm bg-primary text-white">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-accent" /> Security Context
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-blue-100">Access Level</Label>
                    <Select value={formData.level} onValueChange={v => setFormData({...formData, level: v})}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Full Access</SelectItem>
                        <SelectItem value="limited">Limited Operations</SelectItem>
                        <SelectItem value="view">View Only (Auditor)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-blue-100">Default Status</Label>
                    <Select value={formData.status} onValueChange={v => setFormData({...formData, status: v})}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active (Immediate)</SelectItem>
                        <SelectItem value="inactive">Inactive (Draft)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
                <CardFooter className="pt-0 pb-6 flex flex-col gap-4">
                  <Button type="submit" disabled={isSaving} className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 shadow-lg">
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                    Confirm & Create Role
                  </Button>
                  <Button variant="ghost" asChild className="w-full text-blue-100 hover:text-white hover:bg-white/10">
                    <Link href="/users/permissions">Cancel</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" /> Strategy Tip
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed italic">
                  "Custom roles are ideal for delegating specific tasks without exposing sensitive financial or global system data. Always start with 'View Only' and expand permissions as needed."
                </CardContent>
              </Card>

              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex items-start gap-3">
                <ShieldAlert className="h-5 w-5 text-orange-600 shrink-0" />
                <p className="text-[10px] text-orange-800 leading-tight">
                  <strong>Warning:</strong> Elevating a custom role to 'Full Access' requires Super Admin secondary validation after creation.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </DashboardShell>
  )
}
