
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
  Ticket, 
  Plus, 
  Trash2, 
  Search, 
  Calendar, 
  Percent, 
  CircleDollarSign, 
  Zap,
  Info,
  CheckCircle2,
  Clock,
  Filter,
  MoreHorizontal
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

// Professional mock events for targeting
const platformEvents = [
  { id: "482910", name: "Tomorrowland 2024" },
  { id: "992102", name: "Global Tech Summit" },
  { id: "110293", name: "Indie Film Festival" },
  { id: "882104", name: "Summer Food Expo" },
  { id: "552918", name: "Rock Fest 2024" },
]

export default function PromoCodesPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [eventSearch, setEventSearch] = useState("")

  const [promoCodes, setPromoCodes] = useState([
    { 
      id: "PC-001", 
      code: "SUMMER20", 
      type: "percentage", 
      value: "20%", 
      target: "Global", 
      uses: "142 / 500", 
      expiry: "2024-08-31",
      status: "Active" 
    },
    { 
      id: "PC-002", 
      code: "TECHFEST10", 
      type: "fixed", 
      value: "$10.00", 
      target: "Global Tech Summit", 
      uses: "85 / 200", 
      expiry: "2024-09-10",
      status: "Active" 
    },
    { 
      id: "PC-003", 
      code: "VIPACCESS", 
      type: "percentage", 
      value: "50%", 
      target: "Tomorrowland 2024", 
      uses: "12 / 50", 
      expiry: "2024-07-15",
      status: "Expired" 
    },
  ])

  const [formData, setFormData] = useState({
    code: "",
    type: "percentage",
    value: "",
    targetType: "global",
    targetEventId: "",
    expiryDate: "",
    maxUses: "",
  })

  const filteredCodes = promoCodes.filter(pc => 
    pc.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pc.target.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredEvents = platformEvents.filter(evt => 
    evt.name.toLowerCase().includes(eventSearch.toLowerCase()) || 
    evt.id.includes(eventSearch)
  )

  const handleCreateCode = (e: React.FormEvent) => {
    e.preventDefault()
    
    const targetName = formData.targetType === 'global' 
      ? 'Global' 
      : platformEvents.find(e => e.id === formData.targetEventId)?.name || 'Event Specific'

    const newCode = {
      id: `PC-${Math.floor(1000 + Math.random() * 9000)}`,
      code: formData.code.toUpperCase(),
      type: formData.type,
      value: formData.type === 'percentage' ? `${formData.value}%` : `$${formData.value}`,
      target: targetName,
      uses: `0 / ${formData.maxUses || '∞'}`,
      expiry: formData.expiryDate || "No Expiry",
      status: "Active"
    }

    setPromoCodes([newCode, ...promoCodes])
    setIsDialogOpen(false)
    setFormData({
      code: "",
      type: "percentage",
      value: "",
      targetType: "global",
      targetEventId: "",
      expiryDate: "",
      maxUses: "",
    })
    
    toast({
      title: "Promo Code Created",
      description: `Coupon ${newCode.code} is now live and ready for redemption.`,
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  const handleDelete = (id: string) => {
    setPromoCodes(promoCodes.filter(pc => pc.id !== id))
    toast({
      title: "Code Removed",
      description: "The discount code has been deactivated and deleted.",
      variant: "destructive"
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Promo & Discount Codes</h1>
            <p className="text-muted-foreground text-sm">Create and manage marketing coupons to drive ticket sales and customer loyalty.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
                <Plus className="h-4 w-4 mr-2" /> Create New Coupon
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Generate Discount Code</DialogTitle>
                <DialogDescription>
                  Configure the terms and validity for your new promotion.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateCode} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="code">Code String</Label>
                    <Input 
                      id="code" 
                      placeholder="e.g. FLASH20" 
                      required 
                      value={formData.code}
                      onChange={e => setFormData({...formData, code: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Discount Type</Label>
                    <Select 
                      value={formData.type} 
                      onValueChange={v => setFormData({...formData, type: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                        <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="value">Discount Value</Label>
                    <div className="relative">
                      <Input 
                        id="value" 
                        type="number" 
                        placeholder="0.00" 
                        required 
                        className={formData.type === 'percentage' ? 'pr-8' : 'pl-8'}
                        value={formData.value}
                        onChange={e => setFormData({...formData, value: e.target.value})}
                      />
                      {formData.type === 'percentage' ? (
                        <span className="absolute right-3 top-2.5 text-muted-foreground">%</span>
                      ) : (
                        <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max">Max Redemptions</Label>
                    <Input 
                      id="max" 
                      type="number" 
                      placeholder="Unlimited" 
                      value={formData.maxUses}
                      onChange={e => setFormData({...formData, maxUses: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <Label>Coupon Targeting</Label>
                  <Select 
                    value={formData.targetType} 
                    onValueChange={v => setFormData({...formData, targetType: v, targetEventId: ""})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="global">Global (All Events)</SelectItem>
                      <SelectItem value="event">Event Specific</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.targetType === 'event' && (
                  <div className="space-y-2">
                    <Label>Target Event</Label>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search Event ID or Name..." 
                        className="pl-8 h-9 text-xs mb-2"
                        value={eventSearch}
                        onChange={e => setEventSearch(e.target.value)}
                      />
                    </div>
                    <Select 
                      value={formData.targetEventId} 
                      onValueChange={v => setFormData({...formData, targetEventId: v})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose an event..." />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredEvents.map(evt => (
                          <SelectItem key={evt.id} value={evt.id}>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-primary">#{evt.id}</span>
                              <span>{evt.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input 
                    id="expiry" 
                    type="date" 
                    value={formData.expiryDate}
                    onChange={e => setFormData({...formData, expiryDate: e.target.value})}
                  />
                </div>

                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full">Activate Coupon</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Coupons</div>
                <Ticket className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">14</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> All systems online
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Redemptions</div>
                <Zap className="h-4 w-4 text-accent fill-accent" />
              </div>
              <div className="text-2xl font-bold">1,284</div>
              <p className="text-[10px] text-muted-foreground mt-1">Across lifetime</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Revenue Saved</div>
                <CircleDollarSign className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">$12,402</div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">Customer incentives</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Avg. Discount</div>
                <Percent className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">12.4%</div>
              <p className="text-[10px] text-blue-200 mt-1">Platform wide average</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Active & Historical Coupons</CardTitle>
                <CardDescription>Monitor redemption rates and manage code status.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search code or target..." 
                    className="pl-8 h-10 bg-white"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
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
                  <TableHead>Coupon Identity</TableHead>
                  <TableHead>Discount Value</TableHead>
                  <TableHead>Applicable Target</TableHead>
                  <TableHead>Usage Progress</TableHead>
                  <TableHead>Expires On</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCodes.map((pc) => (
                  <TableRow key={pc.id} className="hover:bg-slate-50 transition-colors">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 font-mono tracking-wider">{pc.code}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">{pc.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {pc.type === 'percentage' ? (
                          <div className="p-1 bg-blue-50 text-blue-600 rounded">
                            <Percent className="h-3 w-3" />
                          </div>
                        ) : (
                          <div className="p-1 bg-emerald-50 text-emerald-600 rounded">
                            <CircleDollarSign className="h-3 w-3" />
                          </div>
                        )}
                        <span className="font-bold text-slate-900">{pc.value}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-700">{pc.target}</span>
                        <Badge variant="outline" className="w-fit text-[10px] mt-1 h-4 bg-white">
                          {pc.target === 'Global' ? 'Platform Wide' : 'Event Limited'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 w-24">
                        <span className="text-[10px] text-muted-foreground font-bold">{pc.uses}</span>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${(parseInt(pc.uses.split('/')[0]) / parseInt(pc.uses.split('/')[1])) * 100}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-3 w-3" /> {pc.expiry}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-slate-400 hover:text-rose-600"
                          onClick={() => handleDelete(pc.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t py-4 justify-center">
            <p className="text-[10px] text-muted-foreground flex items-center gap-1 uppercase tracking-widest font-bold">
              <Info className="h-3 w-3" /> Promo codes are applied at the final checkout stage.
            </p>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
