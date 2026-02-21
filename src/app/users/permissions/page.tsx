"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  ShieldCheck, 
  Plus, 
  Lock, 
  Users, 
  Ticket, 
  CircleDollarSign, 
  Save,
  ChevronRight,
  ShieldAlert
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

const initialRoles = [
  { 
    id: "role-1", 
    name: "Super Admin", 
    description: "Full system access with no restrictions.", 
    count: 2, 
    permissions: ["all"],
    isSystem: true
  },
  { 
    id: "role-2", 
    name: "Company Manager", 
    description: "Manage specific company portfolios and event approvals.", 
    count: 12, 
    permissions: ["event:approve", "event:edit", "user:view"],
    isSystem: false
  },
  { 
    id: "role-3", 
    name: "Organizer", 
    description: "Manage own events and view sales reports.", 
    count: 124, 
    permissions: ["event:create", "event:manage_own", "reports:view"],
    isSystem: false
  },
  { 
    id: "role-4", 
    name: "Finance Officer", 
    description: "View transactions and manage payout reconciliations.", 
    count: 5, 
    permissions: ["finance:view", "finance:payout", "reports:view"],
    isSystem: false
  }
]

export default function RolePermissionPage() {
  const { toast } = useToast()
  const [roles, setRoles] = useState(initialRoles)
  const [selectedRoleId, setSelectedRoleId] = useState("role-2")
  const [isSaving, setIsSaving] = useState(false)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  
  // New Role Form State
  const [newRole, setNewRole] = useState({
    name: "",
    description: ""
  })

  const selectedRole = roles.find(r => r.id === selectedRoleId)

  const handleSavePermissions = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Permissions Synchronized",
        description: `Access levels for ${selectedRole?.name} have been updated.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRole.name) return

    const roleToAdd = {
      id: `role-${Math.random().toString(36).substr(2, 9)}`,
      name: newRole.name,
      description: newRole.description,
      count: 0,
      permissions: [],
      isSystem: false
    }

    setRoles([...roles, roleToAdd])
    setSelectedRoleId(roleToAdd.id)
    setIsCreateDialogOpen(false)
    setNewRole({ name: "", description: "" })
    
    toast({
      title: "Role Created",
      description: `${roleToAdd.name} has been added to the system directory.`,
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Role & Permission</h1>
            <p className="text-muted-foreground text-sm mt-1">Define platform hierarchy and manage granular access tokens for system identities.</p>
          </div>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
                <Plus className="h-4 w-4 mr-2" /> Create New Role
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Define New Platform Role</DialogTitle>
                <DialogDescription>
                  Create a new organizational identity. You can assign specific permissions after creation.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateRole} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="roleName">Role Identity Name</Label>
                  <Input 
                    id="roleName" 
                    placeholder="e.g. Regional Manager" 
                    required 
                    value={newRole.name}
                    onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roleDesc">Scope of Authority</Label>
                  <Textarea 
                    id="roleDesc" 
                    placeholder="Describe the responsibilities of this role..." 
                    className="min-h-[100px]"
                    value={newRole.description}
                    onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                  />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full font-bold">Initialize Role</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="border-none shadow-sm bg-blue-50/50 border-l-4 border-l-primary overflow-hidden">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm text-primary shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-blue-900">Platform Access Architecture</h4>
                <p className="text-sm text-blue-800/80 leading-relaxed">
                  This section defines what each role can access or modify in the system. Functions include creating new roles (e.g., Regional Manager, Finance Officer), 
                  assigning permissions (view, edit, delete, approve), and defining operational hierarchy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white/60 p-3 rounded-lg border border-blue-100">
                    <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">Organizer</p>
                    <p className="text-xs text-blue-900 italic">"Can manage only own events"</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded-lg border border-blue-100">
                    <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">Company Manager</p>
                    <p className="text-xs text-blue-900 italic">"Can approve events but cannot change commission"</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded-lg border border-blue-100">
                    <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">Finance Officer</p>
                    <p className="text-xs text-blue-900 italic">"Can view transactions but cannot edit events"</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="bg-slate-50/50 border-b p-4">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">Platform Roles</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`w-full flex items-center justify-between p-4 text-left transition-all hover:bg-slate-50 ${selectedRoleId === role.id ? 'bg-primary/5 border-r-4 border-primary' : ''}`}
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold truncate ${selectedRoleId === role.id ? 'text-primary' : 'text-slate-900'}`}>{role.name}</span>
                          {role.isSystem && <Badge className="text-[8px] h-3.5 bg-slate-900">SYSTEM</Badge>}
                        </div>
                        <span className="text-[10px] text-muted-foreground line-clamp-1">{role.description}</span>
                      </div>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${selectedRoleId === role.id ? 'text-primary translate-x-1' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-primary text-white">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Users className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest">Active Users</p>
                    <p className="text-2xl font-bold">{selectedRole?.count} accounts</p>
                  </div>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed opacity-80">
                  Users assigned to this role will inherit all active permissions defined in the configuration panel.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-lg bg-white overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between py-4">
                <div>
                  <CardTitle className="text-lg">Permission Configuration</CardTitle>
                  <CardDescription>Managing capabilities for <span className="text-primary font-bold">{selectedRole?.name}</span></CardDescription>
                </div>
                <Button onClick={handleSavePermissions} disabled={isSaving || selectedRole?.isSystem} className="gap-2">
                  {isSaving ? <ShieldCheck className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save Changes
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Ticket className="h-4 w-4 text-primary" />
                      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Event Management</h4>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                        <div className="space-y-0.5">
                          <Label className="text-sm font-bold">Approve/Reject Events</Label>
                          <p className="text-[10px] text-muted-foreground">Authorize public listing of events.</p>
                        </div>
                        <Switch defaultChecked={selectedRole?.permissions.includes('event:approve') || selectedRole?.permissions.includes('all')} disabled={selectedRole?.isSystem} />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                        <div className="space-y-0.5">
                          <Label className="text-sm font-bold">Edit All Events</Label>
                          <p className="text-[10px] text-muted-foreground">Modify any event details globally.</p>
                        </div>
                        <Switch defaultChecked={selectedRole?.permissions.includes('event:edit') || selectedRole?.permissions.includes('all')} disabled={selectedRole?.isSystem} />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 bg-slate-50/30">
                    <div className="flex items-center gap-2 mb-2">
                      <CircleDollarSign className="h-4 w-4 text-emerald-600" />
                      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Financial Controls</h4>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 transition-colors">
                        <div className="space-y-0.5">
                          <Label className="text-sm font-bold">View Transactions</Label>
                          <p className="text-[10px] text-muted-foreground">Access platform payment logs.</p>
                        </div>
                        <Switch defaultChecked={selectedRole?.permissions.includes('finance:view') || selectedRole?.permissions.includes('all')} disabled={selectedRole?.isSystem} />
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 transition-colors">
                        <div className="space-y-0.5">
                          <Label className="text-sm font-bold">Manage Payouts</Label>
                          <p className="text-[10px] text-muted-foreground">Authorize fund release to organizers.</p>
                        </div>
                        <Switch defaultChecked={selectedRole?.permissions.includes('finance:payout') || selectedRole?.permissions.includes('all')} disabled={selectedRole?.isSystem} />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="h-4 w-4 text-orange-600" />
                      <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Users & System</h4>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                        <div className="space-y-0.5">
                          <Label className="text-sm font-bold">Manage User Status</Label>
                          <p className="text-[10px] text-muted-foreground">Suspend/Block user accounts.</p>
                        </div>
                        <Switch defaultChecked={selectedRole?.permissions.includes('user:view') || selectedRole?.permissions.includes('all')} disabled={selectedRole?.isSystem} />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t flex justify-between px-8 py-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ShieldAlert className="h-4 w-4 text-orange-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest italic">Permission changes affect active sessions on next refresh</span>
                </div>
                {selectedRole?.isSystem && (
                  <Badge variant="outline" className="bg-white text-orange-700 border-orange-200">System Role Protected</Badge>
                )}
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
