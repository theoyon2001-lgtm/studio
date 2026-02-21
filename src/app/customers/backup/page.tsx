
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Database,
  Download,
  History,
  RotateCcw,
  Trash2,
  ShieldCheck,
  HardDrive,
  Loader2,
  Calendar,
  AlertTriangle,
  FileJson,
  Plus
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function BackupRestorePage() {
  const { toast } = useToast()
  const [isBackingUp, setIsBackingUp] = useState(false)
  const [backups, setBackups] = useState([
    { id: "BK-9921", name: "Weekly Scheduled Backup", date: "Oct 24, 2023, 03:00 AM", size: "124 MB", records: "12,842", status: "Healthy" },
    { id: "BK-9918", name: "Post-Migration Snapshot", date: "Oct 15, 2023, 11:45 PM", size: "118 MB", records: "12,401", status: "Healthy" },
    { id: "BK-9850", name: "Manual System Snapshot", date: "Sept 30, 2023, 02:15 PM", size: "115 MB", records: "11,920", status: "Archived" },
  ])

  const handleCreateBackup = () => {
    setIsBackingUp(true)
    setTimeout(() => {
      const newBackup = {
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        name: "Manual On-Demand Backup",
        date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        size: "126 MB",
        records: "12,842",
        status: "Healthy"
      }
      setBackups([newBackup, ...backups])
      setIsBackingUp(false)
      toast({
        title: "Backup Complete",
        description: "Your system snapshot has been securely stored.",
        className: "bg-emerald-50 border-emerald-200 text-emerald-900",
      })
    }, 2000)
  }

  const handleRestore = (name: string) => {
    toast({
      title: "Restore Initiated",
      description: `System is reverting to snapshot: ${name}. This may take a few minutes.`,
    })
  }

  const handleDelete = (id: string) => {
    setBackups(backups.filter(b => b.id !== id))
    toast({
      variant: "destructive",
      title: "Backup Deleted",
      description: "The snapshot has been removed from storage.",
    })
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Backup & Recovery</h1>
            <p className="text-muted-foreground">Secure your customer database with point-in-time snapshots and disaster recovery tools.</p>
          </div>
          <Button 
            onClick={handleCreateBackup} 
            disabled={isBackingUp}
            className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 shadow-lg shadow-accent/20"
          >
            {isBackingUp ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" /> Creating Snapshot...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" /> Create New Backup
              </>
            )}
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Last Backup</div>
                <History className="h-4 w-4 text-blue-500" />
              </div>
              <div className="text-xl font-bold">{backups[0]?.date.split(',')[0]}</div>
              <p className="text-xs text-emerald-600 mt-1 font-medium">Automatic system healthy</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Storage Used</div>
                <HardDrive className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-xl font-bold">1.4 GB</div>
              <p className="text-xs text-muted-foreground mt-1">Snapshot retention: 30 days</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-muted-foreground">Records Secured</div>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-xl font-bold">12,842</div>
              <p className="text-xs text-muted-foreground mt-1">Customer profiles verified</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Database Snapshots</CardTitle>
                <CardDescription>Select a point-in-time backup to download or restore.</CardDescription>
              </div>
              <Badge variant="outline" className="bg-white">
                <Database className="h-3 w-3 mr-1" /> SQL/JSON Format
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow>
                  <TableHead className="w-[300px]">Backup Identity</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead>Size & Capacity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {backups.map((backup) => (
                  <TableRow key={backup.id} className="hover:bg-slate-50/50 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                          <FileJson className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">{backup.name}</span>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{backup.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-3 w-3" /> {backup.date}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">{backup.size}</span>
                        <span className="text-xs text-muted-foreground">{backup.records} entries</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={backup.status === "Healthy" ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-400"}>
                        {backup.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600" title="Download">
                          <Download className="h-4 w-4" />
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-orange-600" title="Restore">
                              <RotateCcw className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle className="flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5 text-orange-500" /> Confirm Data Restore
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                You are about to restore the database to the state recorded on <strong>{backup.date}</strong>. 
                                This will overwrite all current data. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleRestore(backup.name)}
                                className="bg-orange-600 hover:bg-orange-700"
                              >
                                Yes, Restore Database
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>

                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-slate-400 hover:text-rose-600"
                          onClick={() => handleDelete(backup.id)}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="bg-slate-50/50 border-t py-4 text-center justify-center">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> All backups are encrypted using AES-256 and stored in multi-region data centers.
            </p>
          </CardFooter>
        </Card>
      </div>
    </DashboardShell>
  )
}
