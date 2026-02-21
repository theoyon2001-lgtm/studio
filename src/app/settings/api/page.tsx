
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
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { 
  Percent, 
  DollarSign, 
  Globe, 
  Save, 
  Plus, 
  Trash2, 
  Calculator,
  Wallet,
  ShieldCheck,
  Info,
  Clock
} from "lucide-react"

export default function FinancialGovernancePage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const [vatRate, setVatRate] = useState(15)
  const [serviceCharge, setServiceCharge] = useState(5)
  const [baseCurrency, setBaseCurrency] = useState("BDT")

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Financial Settings Updated",
        description: "VAT, Service Charge, and Currency configurations are now active.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 1000)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Financial Governance</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage global tax rates, service fees, and regional currency support.</p>
          </div>
          <Button onClick={handleSave} disabled={loading} className="bg-primary hover:bg-primary/90 h-11 px-6 shadow-lg shadow-primary/20">
            {loading ? <Clock className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Save Financial Config
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Global VAT</div>
                <Percent className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{vatRate}%</div>
              <p className="text-[10px] text-muted-foreground mt-1">Standard rate for all tickets</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Charge</div>
                <Calculator className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold">{serviceCharge}%</div>
              <p className="text-[10px] text-muted-foreground mt-1">Platform processing fee</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Base Currency</div>
                <Globe className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">{baseCurrency}</div>
              <p className="text-[10px] text-blue-200 mt-1">Global platform settlement</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* VAT & Service Charge */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Tax & Fees</CardTitle>
                <CardDescription>Define the percentage-based costs added to ticket prices.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label className="font-bold">Global VAT Percentage</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={vatRate} 
                      onChange={(e) => setVatRate(parseFloat(e.target.value))}
                      className="h-11 pr-10 font-bold"
                    />
                    <span className="absolute right-4 top-2.5 text-muted-foreground font-bold">%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Applied to the final checkout amount for all customers.</p>
                </div>

                <div className="space-y-2 pt-4">
                  <Label className="font-bold">Platform Service Charge</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={serviceCharge} 
                      onChange={(e) => setServiceCharge(parseFloat(e.target.value))}
                      className="h-11 pr-10 font-bold"
                    />
                    <span className="absolute right-4 top-2.5 text-muted-foreground font-bold">%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Additional fee for maintenance and payment gateway overhead.</p>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border bg-blue-50/30 border-blue-100">
                  <div className="space-y-0.5">
                    <Label className="font-bold text-blue-900">Tax-Inclusive Pricing</Label>
                    <p className="text-[10px] text-blue-700">Show final price including VAT on event pages.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Currency Management */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Multi-Currency Support</CardTitle>
                <CardDescription>Manage regional currency display and conversion rules.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label className="font-bold">Settlement Currency (Base)</Label>
                  <Select value={baseCurrency} onValueChange={setBaseCurrency}>
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="BDT">Bangladeshi Taka (BDT)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="font-bold">Enabled Secondary Currencies</Label>
                  <div className="grid gap-3">
                    {[
                      { code: "USD", name: "US Dollar", rate: "110.50", active: true },
                      { code: "EUR", name: "Euro", rate: "120.20", active: false },
                      { code: "INR", name: "Indian Rupee", rate: "1.32", active: true },
                    ].map((cur) => (
                      <div key={cur.code} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-white">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center font-bold text-xs">
                            {cur.code}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{cur.name}</p>
                            <p className="text-[10px] text-muted-foreground">1 {cur.code} = {cur.rate} {baseCurrency}</p>
                          </div>
                        </div>
                        <Switch checked={cur.active} />
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full border-2 border-dashed border-slate-200 text-slate-500 hover:border-primary/50 hover:text-primary h-10">
                    <Plus className="h-4 w-4 mr-2" /> Add Currency Support
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="border-t bg-slate-50/50 flex flex-col items-start gap-2 py-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" /> Dynamic Rates: Active
                </div>
                <p className="text-[10px] text-slate-400 italic">Exchange rates are synchronized every 6 hours via Open Exchange Rates API.</p>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 flex items-start gap-4 mb-10">
          <div className="p-3 bg-white rounded-xl shadow-sm text-orange-600 shrink-0">
            <Info className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-orange-900">Regulatory Compliance Note</h4>
            <p className="text-sm text-orange-700 leading-relaxed italic">
              Changes to global VAT and Service Charge percentages will apply to all <strong>future transactions</strong>. Active bookings and pending payouts will maintain the rates at which they were originally calculated to ensure financial consistency and prevent reconciliation errors.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
