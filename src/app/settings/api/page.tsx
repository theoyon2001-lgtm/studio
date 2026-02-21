
"use client"

import { useState, useMemo } from "react"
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
  Clock,
  Receipt,
  ArrowRight
} from "lucide-react"

export default function TaxCalculatorPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  // Configuration State
  const [vatRate, setVatRate] = useState(15)
  const [serviceCharge, setServiceCharge] = useState(5)
  const [baseCurrency, setBaseCurrency] = useState("BDT")

  // Preview State
  const [testPrice, setTestPrice] = useState(1000)

  const calculation = useMemo(() => {
    const vat = (testPrice * vatRate) / 100
    const sc = (testPrice * serviceCharge) / 100
    const total = testPrice + vat + sc
    return { vat, sc, total }
  }, [testPrice, vatRate, serviceCharge])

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
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Tax & Fee Calculator</h1>
            <p className="text-muted-foreground text-sm mt-1">Configure VAT percentages, service charges, and multi-currency support for total amount calculation.</p>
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

        <div className="grid gap-6 lg:grid-cols-5">
          {/* VAT & Service Charge Controls */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-lg h-full">
              <CardHeader className="border-b bg-slate-50/50">
                <CardTitle className="text-lg">Tax & Fee Rules</CardTitle>
                <CardDescription>Define percentage-based costs added to ticket prices.</CardDescription>
              </CardHeader>
              <CardContent className="pt-8 space-y-6">
                <div className="space-y-2">
                  <Label className="font-bold">Global VAT Percentage</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={vatRate} 
                      onChange={(e) => setVatRate(parseFloat(e.target.value) || 0)}
                      className="h-11 pr-10 font-bold"
                    />
                    <span className="absolute right-4 top-2.5 text-muted-foreground font-bold">%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Calculated on the base ticket price.</p>
                </div>

                <div className="space-y-2 pt-4">
                  <Label className="font-bold">Platform Service Charge</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      value={serviceCharge} 
                      onChange={(e) => setServiceCharge(parseFloat(e.target.value) || 0)}
                      className="h-11 pr-10 font-bold"
                    />
                    <span className="absolute right-4 top-2.5 text-muted-foreground font-bold">%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Covers maintenance and payment overhead.</p>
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

          {/* Total Amount Preview Calculator */}
          <div className="lg:col-span-3">
            <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden h-full">
              <CardHeader className="border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-lg">
                    <Receipt className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Total Amount Preview</CardTitle>
                    <CardDescription className="text-slate-400">Live calculation based on current settings.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-8 space-y-8">
                <div className="space-y-4">
                  <Label className="text-slate-300 font-bold">Input Base Ticket Price</Label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-accent font-bold text-xl">$</span>
                    <Input 
                      type="number" 
                      value={testPrice} 
                      onChange={(e) => setTestPrice(parseFloat(e.target.value) || 0)}
                      className="h-14 pl-10 bg-white/5 border-white/10 text-2xl font-bold text-white focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="space-y-4 bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">Base Price</span>
                    <span className="font-medium">${testPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">VAT ({vatRate}%)</span>
                    <span className="font-medium text-blue-400">+ ${calculation.vat.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">Service Charge ({serviceCharge}%)</span>
                    <span className="font-medium text-emerald-400">+ ${calculation.sc.toFixed(2)}</span>
                  </div>
                  <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-white">Total Amount</span>
                    <div className="text-right">
                      <span className="text-3xl font-black text-accent">${calculation.total.toFixed(2)}</span>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Net Settlement: {baseCurrency}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-white/5 border-t border-white/10 py-4 justify-center">
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="h-3 w-3 text-accent" />
                  Calculation follows regional financial compliance standards.
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Currency Management Footer */}
        <Card className="border-none shadow-sm bg-white overflow-hidden mb-10">
          <CardHeader className="bg-slate-50/50 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" /> Multi-Currency Support
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <Label className="font-bold">Base Settlement Currency</Label>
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
                <p className="text-xs text-muted-foreground italic flex items-start gap-2">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-blue-500" />
                  All internal accounting and payouts to organizers are calculated in the base currency regardless of customer checkout currency.
                </p>
              </div>
              <div className="space-y-4">
                <Label className="font-bold">Secondary Support Status</Label>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                    <span className="text-sm font-bold">USD Support</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                    <span className="text-sm font-bold">EUR Support</span>
                    <Switch />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
