"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  FileText, 
  Plus, 
  Search, 
  Copy, 
  Trash2, 
  Sparkles, 
  Loader2, 
  Mail, 
  CheckCircle2,
  Clock,
  Info,
  Globe,
  Variable,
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
import { generateMarketingContent } from "@/ai/flows/marketing-content-flow"

const TEMPLATE_CATEGORIES = [
  "Ticket Confirmation",
  "Refund Confirmation",
  "Registration Closure Notice",
  "Payment Confirmation",
  "Payment Failed Notification",
  "Event Reminder",
  "Event Rescheduled Notice",
  "Event Cancellation Notice",
  "Invoice Notification",
  "Account Verification",
  "Password Reset",
  "Welcome Email",
  "Promotional Offer Announcement",
  "Early Bird Offer Notice",
  "Seat Upgrade Notification",
  "Waitlist Confirmation",
  "Organizer Approval Notification",
  "Support Ticket Acknowledgment",
  "Feedback Request",
  "Thank You Message"
]

export default function MarketingTemplatesPage() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)

  const [templates, setTemplates] = useState([
    { 
      id: "TPL-001", 
      name: "Ticket Confirmation - Standard", 
      type: "Ticket Confirmation", 
      lang: "EN", 
      updated: "2h ago",
      status: "Active" 
    },
    { 
      id: "TPL-002", 
      name: "Refund Processed - Official", 
      type: "Refund Confirmation", 
      lang: "EN", 
      updated: "Yesterday",
      status: "Active" 
    },
    { 
      id: "TPL-003", 
      name: "Reg. Closure Notice - Urgent", 
      type: "Registration Closure Notice", 
      lang: "EN", 
      updated: "3 days ago",
      status: "Draft" 
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    type: "Ticket Confirmation",
    subject: "",
    body: "",
    language: "en"
  })

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const newTpl = {
      id: `TPL-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name,
      type: formData.type,
      lang: formData.language.toUpperCase(),
      updated: "Just now",
      status: "Active"
    }
    setTemplates([newTpl, ...templates])
    setIsDialogOpen(false)
    setFormData({ name: "", type: "Ticket Confirmation", subject: "", body: "", language: "en" })
    toast({
      title: "Template Saved",
      description: "Reusable content asset has been added to your library.",
      className: "bg-emerald-50 border-emerald-200 text-emerald-900",
    })
  }

  const handleAiGenerate = async () => {
    setAiLoading(true)
    try {
      const result = await generateMarketingContent({
        contentType: "emailTemplate",
        campaignGoal: `Generate a professional ${formData.type} template for an event platform.`,
        targetAudience: "Confirmed ticket holders and interested customers",
      })
      setFormData({ ...formData, body: result.generatedContent })
      toast({ description: "AI has drafted a high-quality template body." })
    } catch (error) {
      toast({ variant: "destructive", description: "AI generation failed." })
    } finally {
      setAiLoading(false)
    }
  }

  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Content Templates</h1>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-4xl">
              Create reusable templates for: {TEMPLATE_CATEGORIES.join(", ")}.
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20">
                <Plus className="h-4 w-4 mr-2" /> Create Template
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>New Reusable Template</DialogTitle>
                <DialogDescription>
                  Define standard content for platform-automated communications.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tplName">Template Identity Name</Label>
                    <Input 
                      id="tplName" 
                      placeholder="e.g. Standard Confirmation v2" 
                      required 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Template Category</Label>
                    <Select value={formData.type} onValueChange={v => setFormData({...formData, type: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TEMPLATE_CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Email Subject Line (Optional)</Label>
                  <Input 
                    placeholder="e.g. Your tickets for {{event_name}} are ready!" 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Template Body Content</Label>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      className="text-primary h-7 gap-1 font-bold"
                      onClick={handleAiGenerate}
                      disabled={aiLoading}
                    >
                      {aiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                      Draft with AI
                    </Button>
                  </div>
                  <Textarea 
                    placeholder="Enter your template text here. Use {{variable_name}} for dynamic data." 
                    className="min-h-[250px] font-mono text-sm leading-relaxed"
                    value={formData.body}
                    onChange={e => setFormData({...formData, body: e.target.value})}
                    required
                  />
                  <div className="flex flex-wrap gap-2 pt-1">
                    {['customer_name', 'event_name', 'event_id', 'ticket_qty', 'amount'].map(v => (
                      <Badge key={v} variant="outline" className="text-[10px] bg-slate-50 text-slate-500 font-mono">
                        {`{{${v}}}`}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                  <div className="space-y-2">
                    <Label>Primary Language</Label>
                    <Select value={formData.language} onValueChange={v => setFormData({...formData, language: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English (US/UK)</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full">Save Template Asset</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Library Size</div>
                <FileText className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{templates.length} Active</div>
              <p className="text-[10px] text-muted-foreground mt-1">Reusable content blocks</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Most Used</div>
                <Mail className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-lg font-bold truncate">Ticket Confirmation</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold">98% Automations</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Variables Tracked</div>
                <Variable className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">14</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Dynamic data points</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Global Reach</div>
                <Globe className="h-4 w-4 text-purple-500" />
              </div>
              <div className="text-2xl font-bold">4 Languages</div>
              <p className="text-[10px] text-muted-foreground mt-1 italic">EN, ES, FR, DE</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Template Repository</CardTitle>
                <CardDescription>Audited list of communication templates available for system automations.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search templates..." 
                    className="pl-8 h-10 bg-white"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead>Template Name & ID</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Lang</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTemplates.map((tpl) => (
                  <TableRow key={tpl.id} className="hover:bg-slate-50 transition-colors">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900">{tpl.name}</span>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">{tpl.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100 text-[10px] font-bold">
                        {tpl.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs font-bold text-slate-500">{tpl.lang}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {tpl.updated}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={tpl.status === "Active" ? "bg-emerald-500" : "bg-slate-400"}>
                        {tpl.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600" title="Edit">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-rose-600" title="Delete">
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
              <Info className="h-3 w-3" /> Templates use Handlebars syntax for variable injection.
            </p>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
