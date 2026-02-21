"use client"

import { useState } from "react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { 
  Database, 
  RotateCcw, 
  Download, 
  Trash2, 
  History, 
  HardDrive, 
  CloudUpload, 
  ShieldCheck, 
  Info,
  Clock,
  Loader2,
  Calendar,
  Settings2,
  FileJson,
  CheckCircle2
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"

export default function SystemBackupPage() {
  const { toast } = useToast()
  const [isBackingUp, setIsBackingUp] = useState(false)
  const [backups, setBackups] = useState([
    { id: "SYS-BK-992", name: "Monthly Full Snapshot", type: "Full", date: "Oct 01, 2023", size: "4.2 GB", status: "Verified" },
    { id: "SYS-BK-991", name: "Incremental Weekly", type: "Delta", date: "Oct 22, 2023", size: "840 MB", status: "Verified" },
    { id: "SYS-BK-990", name: "Emergency Pre-Update", type: "Full", date: "Oct 15, 2023", size: "4.1 GB", status: "Archived" },
  ])

  const handleManualBackup = () => {
    setIsBackingUp(true)
    setTimeout(() => {
      const newBackup = {
        id: `SYS-BK-${Math.floor(1000 + Math.random() * 900)}`,
        name: "Manual On-Demand System Snapshot",
        type: "Full",
        date: "Just Now",
        size: "4.2 GB",
        status: "Verified"
      }
      setBackups([newBackup, ...backups])
      setIsBackingUp(false)
      toast({
        title: "System Snapshot Created",
        description: "Platform state has been successfully serialized and vaulted.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 2500)
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Platform Backup Engine</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage global system state snapshots, disaster recovery protocols, and archival storage.</p>
          </div>
          <Button 
            onClick={handleManualBackup} 
            disabled={isBackingUp}
            className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20"
          >
            {isBackingUp ? (
              <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Capturing State...</>
            ) : (
              <><CloudUpload className="h-4 w-4 mr-2" /> Trigger System Backup</>
            )}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last Full Success</div>
                <History className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-2xl font-bold">{backups[0].date}</div>
              <p className="text-[10px] text-emerald-600 mt-1 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> System Integrity Validated
              </p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cloud Storage Utilization</div>
                <HardDrive className="h-4 w-4 text-orange-500" />
              </div>
              <div className="flex items-end justify-between mb-2">
                <div className="text-2xl font-bold">12.4 GB</div>
                <span className="text-[10px] font-bold text-slate-400">Quota: 50GB</span>
              </div>
              <Progress value={25} className="h-1.5 bg-slate-100" />
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-primary text-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-bold text-blue-100 uppercase tracking-wider">Auto-Schedule</div>
                <Settings2 className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold">Daily @ 02:00</div>
              <p className="text-[10px] text-blue-200 mt-1 font-medium">Retention: 90 Days</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-2 border-none shadow-sm h-fit">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg">Backup Configuration</CardTitle>
              <CardDescription>Define how and when system data is archived.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <Label className="font-bold">Automated Daily Backup</Label>
                  <p className="text-[10px] text-muted-foreground">Snapshot whole DB during off-peak.</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <Label className="font-bold">Cross-Region Redundancy</Label>
                  <p className="text-[10px] text-muted-foreground">Mirror backups to secondary DC.</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="space-y-0.5">
                  <Label className="font-bold">Notify on Completion</Label>
                  <p className="text-[10px] text-muted-foreground">Send audit log to super admins.</p>
                </div>
                <Switch />
              </div>

              <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                <h4 className="text-xs font-bold text-amber-900 flex items-center gap-2 mb-2">
                  <Clock className="h-3 w-3" /> Recovery Time Objective (RTO)
                </h4>
                <p className="text-[10px] text-amber-700 leading-relaxed italic">
                  Estimated full platform restoration time using current snapshots is <strong>14 minutes</strong>.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3 border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Available Recovery Points</CardTitle>
                  <CardDescription>Select a snapshot to initiate restoration or download data.</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white">Total Snapshots: {backups.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow>
                    <TableHead>Snapshot Identity</TableHead>
                    <TableHead>Data Size</TableHead>
                    <TableHead>Captured At</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {backups.map((bk) => (
                    <TableRow key={bk.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <FileJson className="h-4 w-4" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 text-sm truncate max-w-[180px]">{bk.name}</span>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">{bk.id}</span>
                              <Badge className="text-[8px] h-3.5 px-1 uppercase">{bk.type}</Badge>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs font-medium text-slate-700">{bk.size}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {bk.date}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600" title="Download">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-orange-600" title="Restore">
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-rose-600" title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <div className="p-4 bg-slate-50 border-t flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm text-primary">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight italic uppercase tracking-widest font-bold">
                All backup volumes are encrypted at rest using AES-256 and verified for data integrity every 24 hours. Restoration will cause temporary platform service disruption.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  )
}
