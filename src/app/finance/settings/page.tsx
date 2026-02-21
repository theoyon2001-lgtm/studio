
"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  CircleDollarSign, 
  Percent, 
  Ticket as TicketIcon, 
  ShieldCheck, 
  Save, 
  Plus, 
  Trash2, 
  AlertCircle,
  School,
  HandHeart,
  Info,
  Calendar,
  Zap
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

export default function CommissionSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const [globalSettings, setGlobalSettings] = useState({
    model: "percentage", // percentage, fixed, hybrid
    percentageRate: 10,
    fixedFee: 1.50,
    isActive: true
  })

  const [exceptions, setExceptions] = useState([
    { id: "1", name: "School Programs", type: "category", rule: "Free (0%)", status: "Active" },
    { id: "2", name: "Tomorrowland 2024", type: "event", rule: "Custom ($2.50)", status: "Active" },
    { id: "3", name: "Non-Profit Galas", type: "category", rule: "Reduced (2%)", status: "Active" },
    { id: "4", name: "Community Workshops", type: "event", rule: "Free", status: "Active" },
  ])

  const [newOverride, setNewOverride] = useState({
    target: "",
    type: "event",
    valueType: "free",
    value: ""
  })

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Financial Rules Updated",
        description: "Platform commission structure has been successfully synchronized.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  const handleDeleteException = (id: string) => {
    setExceptions(exceptions.filter(e => e.id !== id))
    toast({
      title: "Exception Removed",
      description: "Standard global rates will now apply to this entity.",
      variant: "destructive"
    })
  }

  const handleAddOverride = () => {
    let rule = ""
    if (newOverride.valueType === "free") {
      rule = "Free"
    } else if (newOverride.valueType === "percentage") {
      rule = `Custom (${newOverride.value}%)`
    } else {
      rule = `Custom ($${newOverride.value})`
    }

    const override = {
      id: Math.random().toString(36).substr(2, 9),
      name: newOverride.target,
      type: newOverride.type,
      rule: rule,
      status: "Active"
    }

    setExceptions([override, ...exceptions])
    setIsDialogOpen(false)
    setNewOverride({
      target: "",
      type: "event",
      valueType: "free",
      value: ""
    })
    toast({
      title: "Override Applied",
      description: `${newOverride.target} now has a custom commission rule.`,
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Commission Strategy</h1>
            <p className="text-muted-foreground">Define and manage how the platform earns. Set any amount for any event, or make it free.</p>
          </div>
          <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90 h-11 px-6 shadow-lg shadow-primary/20">
            {loading ? "Saving..." : <><Save className="h-4 w-4 mr-2" /> Save Configuration</>}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Revenue Model</CardTitle>
                <CircleDollarSign className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{globalSettings.model}</div>
              <p className="text-xs text-muted-foreground mt-1">Default active strategy</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Avg. Earning/Ticket</CardTitle>
                <Percent className="h-4 w-4 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$4.25</div>
              <p className="text-xs text-emerald-600 mt-1 font-medium">+0.15% from last month</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Overrides</CardTitle>
                <Zap className="h-4 w-4 text-orange-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{exceptions.length} Rules</div>
              <p className="text-xs text-muted-foreground mt-1">Specific event/category settings</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Global Default Fees</CardTitle>
                <CardDescription>Primary rates applied when no specific override exists.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <Label>Revenue Collection Model</Label>
                  <Select 
                    value={globalSettings.model} 
                    onValueChange={(v) => setGlobalSettings({...globalSettings, model: v})}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage-based (%)</SelectItem>
                      <SelectItem value="fixed">Fixed per-ticket fee ($)</SelectItem>
                      <SelectItem value="hybrid">Hybrid (Percentage + Fixed)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {globalSettings.model !== 'fixed' && (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Percent className="h-3 w-3 text-muted-foreground" /> Default Percentage
                    </Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        value={globalSettings.percentageRate} 
                        onChange={(e) => setGlobalSettings({...globalSettings, percentageRate: parseFloat(e.target.value)})}
                        className="h-11 pr-10 font-bold text-lg" 
                      />
                      <span className="absolute right-4 top-2.5 text-muted-foreground font-bold">%</span>
                    </div>
                  </div>
                )}

                {globalSettings.model !== 'percentage' && (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <TicketIcon className="h-3 w-3 text-muted-foreground" /> Default Fixed Fee
                    </Label>
                    <div className="relative">
                      <span className="absolute left-4 top-2.5 text-muted-foreground font-bold">$</span>
                      <Input 
                        type="number" 
                        value={globalSettings.fixedFee} 
                        onChange={(e) => setGlobalSettings({...globalSettings, fixedFee: parseFloat(e.target.value)})}
                        className="h-11 pl-8 font-bold text-lg" 
                      />
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="font-bold">Active Platform Fee</Label>
                    <p className="text-xs text-muted-foreground italic">Toggle earning system globally.</p>
                  </div>
                  <Switch checked={globalSettings.isActive} onCheckedChange={(v) => setGlobalSettings({...globalSettings, isActive: v})} />
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-gradient-to-br from-blue-600 to-primary text-white">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Info className="h-5 w-5 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold">Pro-Tip</h4>
                    <p className="text-sm opacity-90 leading-relaxed">
                      You can set individual events to **Free** by adding an override with **0%** or **$0.00** commission. This is ideal for community or school-sponsored events.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="border-b bg-slate-50/50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Event & Category Overrides</CardTitle>
                    <CardDescription>Custom commission amounts for any specific event.</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Plus className="h-4 w-4" /> Add Event Override
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Add Custom Commission Rule</DialogTitle>
                          <DialogDescription>
                            Set any commission amount for any event, or make it free.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid gap-2">
                            <Label htmlFor="target">Event or Category Name</Label>
                            <Input 
                              id="target" 
                              placeholder="e.g. Science Fair 2024" 
                              value={newOverride.target}
                              onChange={(e) => setNewOverride({...newOverride, target: e.target.value})}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label>Override Level</Label>
                            <Select 
                              value={newOverride.type} 
                              onValueChange={(v) => setNewOverride({...newOverride, type: v})}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="event">Specific Event</SelectItem>
                                <SelectItem value="category">Whole Category</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid gap-2">
                            <Label>Commission Model</Label>
                            <Select 
                              value={newOverride.valueType} 
                              onValueChange={(v) => setNewOverride({...newOverride, valueType: v})}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="free">Free (Zero Commission)</SelectItem>
                                <SelectItem value="percentage">Custom Percentage (%)</SelectItem>
                                <SelectItem value="fixed">Custom Fixed Fee ($)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          {newOverride.valueType !== 'free' && (
                            <div className="grid gap-2">
                              <Label>Amount {newOverride.valueType === 'percentage' ? '(%)' : '($)'}</Label>
                              <Input 
                                type="number" 
                                placeholder="0.00" 
                                value={newOverride.value}
                                onChange={(e) => setNewOverride({...newOverride, value: e.target.value})}
                              />
                            </div>
                          )}
                        </div>
                        <DialogFooter>
                          <Button onClick={handleAddOverride} disabled={!newOverride.target}>Apply Override</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Target Entity</TableHead>
                      <TableHead>Level</TableHead>
                      <TableHead>Custom Rule</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exceptions.map((exc) => (
                      <TableRow key={exc.id} className="group hover:bg-slate-50/50 transition-colors">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${exc.rule.includes('Free') ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                              {exc.type === 'category' ? <School className="h-4 w-4" /> : <Calendar className="h-4 w-4" />}
                            </div>
                            <span className="font-bold text-slate-900">{exc.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize text-[10px] bg-white">{exc.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={exc.rule.includes('Free') ? "bg-emerald-500 hover:bg-emerald-600" : "bg-orange-500 hover:bg-orange-600"}>
                            {exc.rule}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDeleteException(exc.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t py-4 justify-center">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Event-level overrides always take precedence over global settings.
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
