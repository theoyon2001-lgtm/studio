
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
  ShieldCheck,
  Mail,
  Calendar,
  User as UserIcon,
  Activity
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const initialUsers = [
  { id: "1", name: "Alice Freeman", email: "alice@example.com", role: "Organizer", status: "Active", joined: "2023-10-12", avatar: "https://picsum.photos/seed/user1/100/100" },
  { id: "2", name: "Bob Smith", email: "bob@payout.com", role: "Manager", status: "Active", joined: "2023-11-05", avatar: "https://picsum.photos/seed/user2/100/100" },
  { id: "3", name: "Charlie Day", email: "char@mail.com", role: "Customer", status: "Suspended", joined: "2024-01-20", avatar: "https://picsum.photos/seed/user3/100/100" },
  { id: "4", name: "Diana Prince", email: "diana@amazon.com", role: "Customer", status: "Active", joined: "2024-02-15", avatar: "https://picsum.photos/seed/user4/100/100" },
  { id: "5", name: "Edward Norton", email: "ed@fight.com", role: "Organizer", status: "Active", joined: "2024-03-01", avatar: "https://picsum.photos/seed/user5/100/100" },
]

export default function UserManagement() {
  const { toast } = useToast()
  const [users, setUsers] = useState(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<typeof initialUsers[0] | null>(null)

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
                            onClick={() => setSelectedUser(user)}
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

        {/* View Profile Dialog */}
        <Dialog open={!!selectedUser} onOpenChange={(open) => !open && setSelectedUser(null)}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-primary" /> User Profile Details
              </DialogTitle>
              <DialogDescription>
                Comprehensive overview of the selected platform identity.
              </DialogDescription>
            </DialogHeader>
            {selectedUser && (
              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border">
                  <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                    <AvatarImage src={selectedUser.avatar} />
                    <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900">{selectedUser.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 uppercase text-[10px] font-bold">
                        {selectedUser.role}
                      </Badge>
                      <Badge className={selectedUser.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}>
                        {selectedUser.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Member Since
                    </p>
                    <p className="text-sm font-medium text-slate-700">{selectedUser.joined}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> Platform ID
                    </p>
                    <p className="text-sm font-mono text-slate-700">#UID-{selectedUser.id.padStart(4, '0')}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Recent Activity Snapshot</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50/50 text-xs">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="flex-1">Last login detected from London, UK</span>
                      <span className="text-muted-foreground text-[10px]">2h ago</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50/50 text-xs">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="flex-1">Profile security settings updated</span>
                      <span className="text-muted-foreground text-[10px]">Yesterday</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1 font-bold" onClick={() => handleEditUser(selectedUser.name)}>
                    <UserCog className="h-4 w-4 mr-2" /> Edit User
                  </Button>
                  <Button variant="outline" size="icon" className="text-rose-600 hover:bg-rose-50" onClick={() => {
                    handleDeleteUser(selectedUser.id);
                    setSelectedUser(null);
                  }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardShell>
  )
}
