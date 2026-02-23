"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import { Bell, Search, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useProfile } from "@/components/profile-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface DashboardShellProps {
  children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
  const { profileImage, adminName } = useProfile()

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-background">
        <header className={cn(
          "flex h-16 shrink-0 items-center justify-between gap-2 px-4 border-b transition-all duration-300 ease-in-out sticky top-0 z-50",
          "bg-white/70 backdrop-blur-md shadow-sm border-slate-200/50",
          "group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12"
        )}>
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1 text-primary hover:bg-primary/5" />
            <Separator orientation="vertical" className="mr-2 h-4 hidden sm:block" />
            <div className="relative w-full max-w-sm hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search platform resources..."
                className="pl-8 h-9 bg-slate-100/50 border-transparent focus:bg-white transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" className="relative h-9 w-9 text-slate-600 hover:text-primary">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-accent ring-2 ring-white"></span>
            </Button>
            
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200 ml-1">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-bold text-slate-900 leading-none">{adminName}</p>
                <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold tracking-widest">Administrator</p>
              </div>
              <div className="relative">
                <div className="h-10 w-10 md:h-11 md:w-11 rounded-full p-0.5 bg-gradient-to-tr from-primary to-accent shadow-md transition-transform hover:scale-105 active:scale-95">
                  <Avatar className="h-full w-full border-2 border-white">
                    <AvatarImage src={profileImage} alt={adminName} className="object-cover" />
                    <AvatarFallback className="text-xs font-bold bg-slate-100 text-primary">{adminName.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden p-4 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}