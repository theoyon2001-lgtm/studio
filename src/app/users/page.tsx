
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal, 
  UserCog, 
  UserX, 
  UserCheck, 
  Eye, 
  Trash2,
  ShieldCheck
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const initialUsers = [
  { id: "1", name: "Alice Freeman", email: "alice@example.com", role: "Organizer", status: "Active", joined: "2023-10-12" },
  { id: "2", name: "Bob Smith", email: "bob@payout.com", role: "Manager", status: "Active", joined: "2023-11-05" },
  { id: "3", name: "Charlie Day", email: "char@mail.com", role: "Customer", status: "Suspended", joined: "2024-01-20" },
  { id: "4", name: "Diana Prince", email: "diana@amazon.com", role: "Customer", status: "Active", joined: "2024-02-15" },
  { id: "5", name: "Edward Norton", email: "ed@fight.com", role: "Organizer", status: "Active", joined: "2024-03-01" },
]

export default function UserManagement() {
  const { toast } = useToast()
  const [users, setUsers] = useState(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleToggleStatus = (id: string) => {
    setUsers(prev => prev.map(user => {
      if (user.id === id) {
        const newStatus = user.status === "Active" ? "Suspended" : "Active"
        toast({
          title: "Status Updated",
          description: `${user.name} is now ${newStatus}.`,
          variant: newStatus === "Suspended" ? "destructive" : "default"
        })
        return { ...user, status: newStatus }
      }
      return user
    }))
  }

  const handleDeleteUser = (id: string) => {
    const user = users.find(u => u.id === id)
    setUsers(prev => prev.filter(u => u.id !== id))
    toast({
      title: "User Deleted",
      description: `${user?.name} has been removed from the platform.`,
      variant: "destructive"
    })
  }

  const handleEditUser = (name: string) => {
    toast({
      title: "Edit Mode",
      description: `Opening permissions editor for ${name}.`
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">User Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage global platform identities, roles, and account accessibility.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 font-bold h-11 px-6 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4 mr-2" /> Add New User
          </Button>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Platform User Directory</CardTitle>
                <CardDescription>Comprehensive list of all registered accounts.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search users..." 
                    className="pl-8 h-10 bg-white" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>User Identity</TableHead>
                  <TableHead>Assigned Role</TableHead>
                  <TableHead>Account Status</TableHead>
                  <TableHead>Member Since</TableHead>
                  <TableHead className="text-right">Management Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id} className="hover:bg-slate-50 transition-colors group">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm">{user.name}</span>
                          <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{user.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 text-[10px] font-bold">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={user.status === "Active" ? "bg-emerald-500 hover:bg-emerald-600" : "bg-rose-500 hover:bg-rose-600"}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-slate-600">{user.joined}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-primary"
                            title="View Profile"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-blue-600"
                            title="Edit Permissions"
                            onClick={() => handleEditUser(user.name)}
                          >
                            <UserCog className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className={`h-8 w-8 ${user.status === 'Active' ? 'text-slate-400 hover:text-orange-600' : 'text-emerald-600'}`}
                            title={user.status === 'Active' ? 'Suspend User' : 'Activate User'}
                            onClick={() => handleToggleStatus(user.id)}
                          >
                            {user.status === 'Active' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-rose-600"
                            title="Delete Account"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground italic">
                      No users found matching your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
          <div className="p-4 bg-slate-50 border-t flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-primary">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <p className="text-[10px] text-muted-foreground leading-tight italic uppercase tracking-widest font-bold">
              Administrative actions are logged in the platform audit trail for compliance. Suspending a user will immediately invalidate their active sessions.
            </p>
          </div>
        </Card>
      </div>
    </DashboardShell>
  )
}
