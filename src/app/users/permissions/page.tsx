
"use client"

import { useState, useMemo } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  ShieldAlert,
  Search,
  Copy,
  Trash2,
  FileText,
  Activity,
  Server,
  Globe,
  Database,
  Code2,
  Eye,
  CheckCircle2,
  AlertTriangle,
  History,
  MoreVertical,
  Layers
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"

// --- Types ---

type DataScope = "all" | "company" | "own"
type ActionType = "view" | "create" | "edit" | "delete" | "approve" | "export" | "override"

interface Permission {
  id: string
  name: string
  actions: ActionType[]
  scope: DataScope
}

interface ModulePermissions {
  module: string
  permissions: Permission[]
}

interface Role {
  id: string
  name: string
  description: string
  type: "system" | "custom"
  level: "full" | "limited" | "view"
  status: "active" | "inactive"
  userCount: number
  modules: ModulePermissions[]
}

// --- Mock Data ---

const ACTIONS: ActionType[] = ["view", "create", "edit", "delete", "approve", "export", "override"]

const INITIAL_MODULES: ModulePermissions[] = [
  {
    module: "User Management",
    permissions: [
      { id: "u1", name: "Users", actions: ["view", "create", "edit", "delete"], scope: "all" },
      { id: "u2", name: "Status Overrides", actions: ["override"], scope: "all" }
    ]
  },
  {
    module: "Event Management",
    permissions: [
      { id: "e1", name: "Events", actions: ["view", "create", "edit", "delete"], scope: "all" },
      { id: "e2", name: "Event Approval", actions: ["approve"], scope: "all" },
      { id: "e3", name: "Edit Any Event", actions: ["edit", "override"], scope: "all" }
    ]
  },
  {
    module: "Finance",
    permissions: [
      { id: "f1", name: "Transactions", actions: ["view", "export"], scope: "all" },
      { id: "f2", name: "Payouts", actions: ["view", "approve"], scope: "all" },
      { id: "f3", name: "Commissions", actions: ["edit", "override"], scope: "all" },
      { id: "f4", name: "Wallets", actions: ["view", "edit"], scope: "all" }
    ]
  },
  {
    module: "Marketing",
    permissions: [
      { id: "m1", name: "Campaigns", actions: ["view", "create", "edit"], scope: "all" },
      { id: "m2", name: "Promo Codes", actions: ["view", "create", "delete"], scope: "all" }
    ]
  }
]

const INITIAL_ROLES: Role[] = [
  {
    id: "r-super-admin",
    name: "Super Admin",
    description: "Full platform access. Can manage all organizations and system settings.",
    type: "system",
    level: "full",
    status: "active",
    userCount: 2,
    modules: INITIAL_MODULES.map(m => ({
      ...m,
      permissions: m.permissions.map(p => ({ ...p, actions: ACTIONS }))
    }))
  },
  {
    id: "r-company-mgr",
    name: "Company Manager",
    description: "Manage specific company portfolios and their organizers.",
    type: "system",
    level: "limited",
    status: "active",
    userCount: 14,
    modules: INITIAL_MODULES.map(m => ({
      ...m,
      permissions: m.permissions.map(p => ({ ...p, scope: "company" }))
    }))
  },
  {
    id: "r-organizer",
    name: "Organizer",
    description: "Manage own events, view sales reports, and handle local attendees.",
    type: "system",
    level: "limited",
    status: "active",
    userCount: 142,
    modules: INITIAL_MODULES.map(m => ({
      ...m,
      permissions: m.permissions.map(p => ({ ...p, scope: "own" }))
    }))
  }
]

// --- Component ---

export default function EnterpriseRBACPage() {
  const { toast } = useToast()
  const [roles, setRoles] = useState<Role[]>(INITIAL_ROLES)
  const [selectedRoleId, setSelectedRoleId] = useState<string>(INITIAL_ROLES[0].id)
  const [isSaving, setIsSaving] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const activeRole = roles.find(r => r.id === selectedRoleId) || roles[0]

  const filteredRoles = roles.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // --- Handlers ---

  const handleToggleAction = (moduleId: string, permId: string, action: ActionType) => {
    if (activeRole.type === "system" && activeRole.id === "r-super-admin") return

    setRoles(prev => prev.map(role => {
      if (role.id !== selectedRoleId) return role
      return {
        ...role,
        modules: role.modules.map(mod => {
          if (mod.module !== moduleId) return mod
          return {
            ...mod,
            permissions: mod.permissions.map(p => {
              if (p.id !== permId) return p
              const hasAction = p.actions.includes(action)
              return {
                ...p,
                actions: hasAction ? p.actions.filter(a => a !== action) : [...p.actions, action]
              }
            })
          }
        })
      }
    }))
  }

  const handleScopeChange = (moduleId: string, permId: string, scope: DataScope) => {
    if (activeRole.type === "system" && activeRole.id === "r-super-admin") return

    setRoles(prev => prev.map(role => {
      if (role.id !== selectedRoleId) return role
      return {
        ...role,
        modules: role.modules.map(mod => {
          if (mod.module !== moduleId) return mod
          return {
            ...mod,
            permissions: mod.permissions.map(p => {
              if (p.id !== permId) return p
              return { ...p, scope }
            })
          }
        })
      }
    }))
  }

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Permissions Synchronized",
        description: `Role hierarchy for ${activeRole.name} updated across all clusters.`,
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1500)
  }

  const handleDuplicate = () => {
    const newRole: Role = {
      ...activeRole,
      id: `r-${Math.random().toString(36).substr(2, 9)}`,
      name: `${activeRole.name} (Copy)`,
      type: "custom",
      userCount: 0
    }
    setRoles([...roles, newRole])
    setSelectedRoleId(newRole.id)
    toast({ description: "Role duplicated successfully." })
  }

  const handleDelete = () => {
    if (activeRole.type === "system") {
      toast({ variant: "destructive", title: "Error", description: "System roles cannot be deleted." })
      return
    }
    setRoles(roles.filter(r => r.id !== activeRole.id))
    setSelectedRoleId(roles[0].id)
    toast({ description: "Role removed from system." })
  }

  // --- UI Components ---

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Role & Permission</h1>
            <p className="text-muted-foreground">Enterprise-level Role Based Access Control (RBAC) for TicketFlow clusters.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleDuplicate}>
              <Copy className="h-4 w-4" /> Duplicate
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
              <Plus className="h-4 w-4 mr-2" /> Create Custom Role
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Defined Roles</div>
              <div className="text-2xl font-bold">{roles.length}</div>
              <p className="text-[10px] text-muted-foreground mt-1">5 System / {roles.length - 5} Custom</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Total Users Linked</div>
              <div className="text-2xl font-bold">{roles.reduce((acc, r) => acc + r.userCount, 0)}</div>
              <p className="text-[10px] text-emerald-600 font-bold">100% Assigned</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="text-xs font-bold text-blue-100 uppercase tracking-wider mb-1">Permission Coverage</div>
              <div className="text-2xl font-bold">100%</div>
              <p className="text-[10px] text-blue-200 mt-1">All API endpoints protected</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white border-l-4 border-l-rose-500">
            <CardContent className="pt-6">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Security Audit</div>
              <div className="text-2xl font-bold flex items-center gap-2">
                Healthy <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">Last verified: 2h ago</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="management" className="w-full">
          <TabsList className="bg-white border shadow-sm h-12 p-1">
            <TabsTrigger value="management" className="gap-2 px-6">
              <ShieldCheck className="h-4 w-4" /> Role Management
            </TabsTrigger>
            <TabsTrigger value="audit" className="gap-2 px-6">
              <History className="h-4 w-4" /> Audit Logs
            </TabsTrigger>
            <TabsTrigger value="architecture" className="gap-2 px-6">
              <Database className="h-4 w-4" /> System Architecture
            </TabsTrigger>
          </TabsList>

          <TabsContent value="management" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-4">
              {/* Sidebar Role List */}
              <div className="lg:col-span-1 space-y-4">
                <Card className="border-none shadow-sm overflow-hidden bg-white">
                  <CardHeader className="bg-slate-50/50 border-b p-4">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search roles..." 
                        className="pl-8 h-9 text-xs" 
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ScrollArea className="h-[600px]">
                      <div className="divide-y divide-slate-100">
                        {filteredRoles.map((role) => (
                          <button
                            key={role.id}
                            onClick={() => setSelectedRoleId(role.id)}
                            className={`w-full flex items-center justify-between p-4 text-left transition-all hover:bg-slate-50 ${selectedRoleId === role.id ? 'bg-primary/5 border-r-4 border-primary' : ''}`}
                          >
                            <div className="flex flex-col gap-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-bold truncate ${selectedRoleId === role.id ? 'text-primary' : 'text-slate-900'}`}>{role.name}</span>
                                {role.type === "system" && <Badge className="text-[8px] h-3.5 bg-slate-900">SYSTEM</Badge>}
                              </div>
                              <span className="text-[10px] text-muted-foreground line-clamp-1">{role.description}</span>
                            </div>
                            <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${selectedRoleId === role.id ? 'text-primary translate-x-1' : 'text-slate-300'}`} />
                          </button>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* Main Permission Matrix */}
              <div className="lg:col-span-3 space-y-6">
                <Card className="border-none shadow-lg bg-white overflow-hidden">
                  <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between py-4">
                    <div className="flex gap-4 items-center">
                      <div className="p-2 bg-primary rounded-lg text-white">
                        <Lock className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Permission Configuration</CardTitle>
                        <CardDescription>Managing capabilities for <span className="text-primary font-bold">{activeRole.name}</span></CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {activeRole.type === "custom" && (
                        <Button variant="ghost" className="text-rose-600 hover:text-rose-700" onClick={handleDelete}>
                          <Trash2 className="h-4 w-4 mr-2" /> Delete Role
                        </Button>
                      )}
                      <Button onClick={handleSave} disabled={isSaving || (activeRole.id === "r-super-admin")} className="gap-2 bg-primary px-6">
                        {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Sync Policy
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="bg-orange-50 border-b border-orange-100 p-3 px-6 flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-orange-600" />
                      <p className="text-[10px] font-bold text-orange-800 uppercase tracking-widest">
                        Data Scope: Defines the visibility boundary (All, Company, or Own Data).
                      </p>
                    </div>
                    <div className="p-6 space-y-8">
                      {activeRole.modules.map((mod) => (
                        <div key={mod.module} className="space-y-4">
                          <div className="flex items-center gap-2 border-b pb-2">
                            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-widest">{mod.module}</h4>
                          </div>
                          <div className="grid gap-4">
                            {mod.permissions.map((perm) => (
                              <div key={perm.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-white transition-colors">
                                <div className="space-y-1 md:w-1/4">
                                  <Label className="text-sm font-bold block">{perm.name}</Label>
                                  <Select 
                                    value={perm.scope} 
                                    onValueChange={(v: any) => handleScopeChange(mod.module, perm.id, v)}
                                    disabled={activeRole.id === "r-super-admin"}
                                  >
                                    <SelectTrigger className="h-7 w-fit text-[10px] bg-white">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="all">Full Platform</SelectItem>
                                      <SelectItem value="company">Assigned Company</SelectItem>
                                      <SelectItem value="own">Own Data Only</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 flex-1">
                                  {ACTIONS.map(action => (
                                    <div key={action} className="flex items-center space-x-2">
                                      <Checkbox 
                                        id={`${perm.id}-${action}`} 
                                        checked={perm.actions.includes(action)}
                                        onCheckedChange={() => handleToggleAction(mod.module, perm.id, action)}
                                        disabled={activeRole.id === "r-super-admin"}
                                      />
                                      <Label 
                                        htmlFor={`${perm.id}-${action}`}
                                        className="text-[10px] uppercase font-medium text-slate-500 cursor-pointer"
                                      >
                                        {action}
                                      </Label>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-50/50 border-t py-4">
                    <p className="text-[10px] text-muted-foreground flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-orange-500" />
                      Critical Security: Admin overrides and financial approving require 2FA authentication regardless of role level.
                    </p>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="audit" className="mt-6">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="border-b bg-slate-50/50 flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Permission Audit Trail</CardTitle>
                  <CardDescription>Track all administrative changes to the role hierarchy.</CardDescription>
                </div>
                <Button variant="outline" size="sm">Export for Compliance</Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Administrator</TableHead>
                      <TableHead>Role Affected</TableHead>
                      <TableHead>Change Detail</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead className="text-right">Integrity</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { admin: "Super Admin", role: "Organizer", change: "Added 'reports:view' permission", time: "10m ago" },
                      { admin: "Super Admin", role: "Company Manager", change: "Restricted 'finance:payout' to Company Scope", time: "1h ago" },
                      { admin: "Admin-02", role: "Scanner", change: "Disabled 'event:delete' capability", time: "Yesterday" },
                    ].map((log, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-bold text-sm">{log.admin}</TableCell>
                        <TableCell><Badge variant="outline">{log.role}</Badge></TableCell>
                        <TableCell className="text-xs italic text-slate-600">{log.change}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{log.time}</TableCell>
                        <TableCell className="text-right"><Badge className="bg-emerald-500">Verified</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="architecture" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-none shadow-sm bg-slate-900 text-white">
                <CardHeader className="border-b border-white/10">
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="h-5 w-5 text-accent" /> Database Schema (SQL)
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <pre className="text-[10px] font-mono leading-relaxed bg-black/30 p-4 rounded-lg overflow-auto">
{`-- Roles Table
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  type ENUM('system', 'custom') DEFAULT 'custom',
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Permissions Table
CREATE TABLE permissions (
  id VARCHAR(50) PRIMARY KEY, -- e.g. 'event:approve'
  module VARCHAR(50) NOT NULL,
  description TEXT
);

-- Role-Permission Matrix (The Core)
CREATE TABLE role_permissions (
  role_id UUID REFERENCES roles(id),
  permission_id VARCHAR(50) REFERENCES permissions(id),
  action ENUM('view', 'create', 'edit', 'delete', 'approve', 'export', 'override'),
  scope ENUM('all', 'company', 'own') DEFAULT 'own',
  PRIMARY KEY (role_id, permission_id, action)
);

-- User-Role Mapping
CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id),
  role_id UUID REFERENCES roles(id),
  PRIMARY KEY (user_id, role_id)
);`}
                  </pre>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-5 w-5 text-primary" /> Backend Validation Logic
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-2">
                    <h5 className="text-sm font-bold text-slate-900">1. Middleware Check</h5>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded">
                      "Every API request is intercepted by a PermissionMiddleware. It extracts the User's role from the JWT token and queries the Redis-cached role_permissions matrix."
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-sm font-bold text-slate-900">2. Scope Validation</h5>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded">
                      "If the permission matches, the middleware calculates the Data Scope. For 'own', it appends 'WHERE owner_id = current_user_id' to the query builder. For 'company', it appends 'WHERE company_id = user_company_id'."
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-sm font-bold text-slate-900">3. Audit Logging</h5>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded">
                      "Successful overrides and deletions are piped to an immutable append-only audit_logs collection in MongoDB for high-velocity logging."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardShell>
  )
}
