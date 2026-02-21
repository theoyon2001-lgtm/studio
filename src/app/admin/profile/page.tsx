
"use client"

import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Lock, 
  Bell, 
  Settings, 
  LogOut,
  Camera,
  CheckCircle2,
  Save,
  KeyRound
} from "lucide-react"
import { useState, useRef } from "react"
import { useToast } from "@/hooks/use-toast"

export default function AdminProfilePage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [profileImage, setProfileImage] = useState("https://picsum.photos/seed/admin/200/200")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [passwordForm, setPasswordForm] = useState({
    current: "",
    new: "",
    confirm: ""
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImage(reader.result as string)
        toast({
          title: "Picture Updated",
          description: "Your profile picture has been changed locally.",
          className: "bg-blue-50 border-blue-200 text-blue-900",
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Profile Updated",
        description: "Your administrative profile has been successfully saved.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.new !== passwordForm.confirm) {
      toast({
        variant: "destructive",
        title: "Mismatch",
        description: "New password and confirmation do not match.",
      })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setPasswordForm({ current: "", new: "", confirm: "" })
      toast({
        title: "Password Changed",
        description: "Your account password has been updated securely.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Admin Profile</h1>
            <p className="text-muted-foreground text-sm">Manage your personal information and account security settings.</p>
          </div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 font-bold uppercase text-[10px] tracking-widest px-3 py-1">
            Super Admin
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1 space-y-6">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardContent className="pt-8 flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-slate-100 flex items-center justify-center">
                    <img 
                      src={profileImage} 
                      alt="Admin Avatar"
                      className="h-full w-full object-cover transition-transform group-hover:scale-110 duration-500"
                    />
                  </div>
                  <input 
                    type="file" 
                    className="hidden" 
                    ref={fileInputRef} 
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-lg border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-4 space-y-1">
                  <h3 className="font-bold text-lg text-slate-900">System Administrator</h3>
                  <p className="text-xs text-muted-foreground">admin@ticketkinun.com</p>
                </div>
                <div className="mt-6 pt-6 border-t w-full flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Account Status</span>
                    <Badge className="bg-emerald-500 h-5 px-2">Verified</Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Member Since</span>
                    <span className="font-medium">Jan 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-slate-900 text-white">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent" /> Security Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-300">2FA is Enabled</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-300">Password is Strong</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="text-xs text-slate-300">Recovery email verified</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Personal Information</CardTitle>
                <CardDescription>Update your display name and contact details.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSave} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fname">First Name</Label>
                      <Input id="fname" defaultValue="System" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lname">Last Name</Label>
                      <Input id="lname" defaultValue="Administrator" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="admin@ticketkinun.com" disabled />
                    <p className="text-[10px] text-muted-foreground italic">Email changes require system-wide security validation.</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" defaultValue="+1 234 567 890" />
                  </div>
                  <div className="pt-4 flex justify-end">
                    <Button type="submit" disabled={loading} className="gap-2 px-8 bg-primary">
                      {loading ? "Saving..." : <><Save className="h-4 w-4" /> Save Changes</>}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Change Password</CardTitle>
                </div>
                <CardDescription>Secure your account by updating your password regularly.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPass">Current Password</Label>
                    <Input 
                      id="currentPass" 
                      type="password" 
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="newPass">New Password</Label>
                      <Input 
                        id="newPass" 
                        type="password" 
                        value={passwordForm.new}
                        onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPass">Confirm New Password</Label>
                      <Input 
                        id="confirmPass" 
                        type="password" 
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                        required 
                      />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <Button type="submit" disabled={loading} variant="outline" className="gap-2 px-8">
                      {loading ? "Updating..." : "Update Password"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be alerted about platform activities.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {[
                    { title: "New Event Submissions", desc: "Get notified when organizers submit new events.", icon: Bell },
                    { title: "Critical Payouts", desc: "Alert for payouts exceeding $10,000 threshold.", icon: ShieldCheck },
                    { title: "System Security Alerts", desc: "Real-time updates on bot activity or IP flags.", icon: Lock },
                  ].map((pref, i) => (
                    <div key={i} className="flex items-center justify-between p-4 px-6 hover:bg-slate-50 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                          <pref.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{pref.title}</p>
                          <p className="text-xs text-muted-foreground">{pref.desc}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="text-[10px] font-bold h-7 uppercase px-3">Enabled</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
