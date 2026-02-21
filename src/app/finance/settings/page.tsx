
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
  Ticket, 
  ShieldCheck, 
  Save, 
  Plus, 
  Trash2, 
  AlertCircle,
  School,
  HandHeart,
  Info
} from "lucide-react"

export default function CommissionSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [globalSettings, setGlobalSettings] = useState({
    model: "percentage", // percentage, fixed, hybrid
    percentageRate: 10,
    fixedFee: 1.50,
    isActive: true
  })

  const [exceptions, setExceptions] = useState([
    { id: "1", name: "School Programs", type: "category", rule: "Zero Commission", status: "Active" },
    { id: "2", name: "Non-Profit Galas", type: "category", rule: "Reduced (2%)", status: "Active" },
    { id: "3", name: "Community Workshops", type: "event", rule: "Zero Commission", status: "Active" },
  ])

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
      description: "Standard global rates will now apply to this category.",
      variant: "destructive"
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Commission Strategy</h1>
            <p className="text-muted-foreground">Define and manage how the platform generates revenue from ticket sales.</p>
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
              <p className="text-xs text-muted-foreground mt-1">Currently active across all markets</p>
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
              <p className="text-xs text-emerald-600 mt-1 font-medium">+0.15% from optimization</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Exception Coverage</CardTitle>
                <AlertCircle className="h-4 w-4 text-orange-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{exceptions.length} Programs</div>
              <p className="text-xs text-muted-foreground mt-1">Operating with non-standard rates</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Global Commission Rules</CardTitle>
                <CardDescription>Primary platform fees applied to standard events.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2">
                  <Label>Primary Earning Model</Label>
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
                      <Percent className="h-3 w-3 text-muted-foreground" /> Percentage Commission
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
                      <Ticket className="h-3 w-3 text-muted-foreground" /> Fixed Fee per Ticket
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
                    <Label className="font-bold">Active Platform Tax</Label>
                    <p className="text-xs text-muted-foreground italic">Enforce collection on all transactions.</p>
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
                    <h4 className="font-bold">Strategy Insight</h4>
                    <p className="text-sm opacity-90 leading-relaxed">
                      Moving to a <strong>Hybrid Model</strong> is currently recommended based on current transaction volumes to increase profitability by <strong>12%</strong> without affecting conversion.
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
                    <CardTitle className="text-lg">Special Event Overrides</CardTitle>
                    <CardDescription>Custom commission rules for specific programs.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" /> Add Exception
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Target Entity</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Commission Rule</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exceptions.map((exc) => (
                      <TableRow key={exc.id} className="group">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                              {exc.name.includes('School') ? <School className="h-4 w-4" /> : <HandHeart className="h-4 w-4" />}
                            </div>
                            <span className="font-bold text-slate-900">{exc.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize text-[10px]">{exc.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={exc.rule.includes('Zero') ? "bg-emerald-500" : "bg-orange-500"}>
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
                  <ShieldCheck className="h-3 w-3" /> All commission overrides require Super Admin authorization for activation.
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
