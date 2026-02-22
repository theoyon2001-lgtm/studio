
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  Ticket,
  Database,
  CircleDollarSign,
  BarChart3,
  Megaphone,
  ShieldAlert,
  Settings,
  ChevronRight,
  LogOut,
  UserCircle,
  Calendar
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    iconColor: "text-indigo-500",
    items: [
      { title: "Platform Overview", url: "/" },
      { title: "Organizer Dashboard", url: "/organizer" },
      { title: "Manager Dashboard", url: "/manager" },
      { title: "Today's Sales", url: "/dashboard/sales" },
      { title: "System warnings", url: "/dashboard/alerts" },
    ],
  },
  {
    title: "User Management",
    url: "/users",
    icon: Users,
    iconColor: "text-blue-500",
    items: [
      { title: "All Users", url: "/users" },
      { title: "Company manager", url: "/users/managers" },
      { title: "Organizers", url: "/users/organizers" },
      { title: "Role & Permission", url: "/users/permissions" },
    ],
  },
  {
    title: "Event Control",
    url: "/events",
    icon: Ticket,
    iconColor: "text-amber-500",
    items: [
      { title: "All Events", url: "/events" },
      { title: "Approve/Reject", url: "/events/approval" },
      { title: "Featured Events", url: "/events/featured" },
      { title: "Categories & Venues", url: "/events/categories" },
      { title: "Registration Settings", url: "/events/settings" },
    ],
  },
  {
    title: "Customer Database",
    url: "/customers",
    icon: Database,
    iconColor: "text-green-500",
    items: [
      { title: "All Customers", url: "/customers" },
      { title: "Segmentation", url: "/customers/segments" },
      { title: "Bulk Actions", url: "/customers/bulk" },
      { title: "Customer Logs", url: "/customers/logs" },
      { title: "Backup & Restore", url: "/customers/backup" },
    ],
  },
  {
    title: "Finance & Commission",
    url: "/finance",
    icon: CircleDollarSign,
    iconColor: "text-emerald-500",
    items: [
      { title: "Commission Settings", url: "/finance/settings" },
      { title: "Platform Earnings", url: "/finance/earnings" },
      { title: "Transactions", url: "/finance/transactions" },
      { title: "Payout Control", url: "/finance/payouts" },
      { title: "Refund Override", url: "/finance/refunds" },
      { title: "Wallet Adjustments", url: "/finance/wallet" },
    ],
  },
  {
    title: "Analytics & Reports",
    url: "/analytics",
    icon: BarChart3,
    iconColor: "text-purple-500",
    items: [
      { title: "Sales Reports", url: "/analytics" },
      { title: "Revenue Analytics", url: "/analytics/revenue" },
      { title: "Organizer Performance", url: "/analytics/organizers" },
      { title: "Conversion Analytics", url: "/analytics/conversion" },
    ],
  },
  {
    title: "Marketing",
    url: "/marketing",
    icon: Megaphone,
    iconColor: "text-pink-500",
    items: [
      { title: "Promo Codes", url: "/marketing/promo-codes" },
      { title: "Campaign Manager", url: "/marketing" },
      { title: "Push Notifications", url: "/marketing/notifications" },
      { title: "Content Templates", url: "/marketing/templates" },
    ],
  },
  {
    title: "Security & Risk",
    url: "/security",
    icon: ShieldAlert,
    iconColor: "text-rose-500",
    items: [
      { title: "Fraud Logs", url: "/security" },
      { title: "Suspicious Activity Monitor", url: "/security/logs" },
      { title: "IP Logs", url: "/security/ip-logs" },
      { title: "Audit Logs", url: "/security/audit" },
      { title: "Bot Protection", url: "/security/bot" },
    ],
  },
  {
    title: "System Settings",
    url: "/settings",
    icon: Settings,
    iconColor: "text-slate-400",
    items: [
      { title: "Payment Provider", url: "/settings/tax" },
      { title: "Tax and currency", url: "/settings/api" },
      { title: "SEO", url: "/settings/seo" },
      { title: "Maintenance Mode", url: "/settings/maintenance" },
      { title: "API", url: "/settings/api-keys" },
      { title: "Backup Database", url: "/settings/backup" },
    ],
  },
]

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
        <div className="absolute inset-0 rounded-full border-[1.5px] border-transparent bg-gradient-to-tr from-[#2D1B69] via-[#7C3AED] to-[#F59E0B] opacity-80" style={{ padding: '1px', backgroundClip: 'content-box, border-box', backgroundImage: 'linear-gradient(white, white), linear-gradient(to top right, #2D1B69, #7C3AED, #F59E0B)' }} />
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 text-[#2D1B69] -rotate-[15deg] relative z-10"
        >
          <path d="M2 9V5.25A2.25 2.25 0 0 1 4.25 3h15.5A2.25 2.25 0 0 1 22 5.25V9" />
          <path d="M22 15v3.75A2.25 2.25 0 0 1 19.75 21H4.25A2.25 2.25 0 0 1 2 18.75V15" />
          <path d="M2 12a3 3 0 0 0 3-3V9" />
          <path d="M2 15a3 3 0 0 1 3-3" />
          <path d="M22 9a3 3 0 0 1-3 3" />
          <path d="M22 12a3 3 0 0 0-3 3" />
          <rect x="9" y="7" width="6" height="10" rx="1" fill="#2D1B69" fillOpacity="0.1" />
          <path d="M11 10h2" strokeWidth="1.5" />
          <path d="M11 12h2" strokeWidth="1.5" />
          <path d="M11 14h2" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="flex flex-col leading-[1.1] group-data-[collapsible=icon]:hidden">
        <span className="text-lg font-black tracking-tight text-[#2D1B69]">Ticket</span>
        <span className="text-lg font-black tracking-tight text-[#2D1B69]">Kinun</span>
      </div>
    </div>
  )
}

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-20 flex items-center justify-center border-b border-sidebar-border/50 px-4">
        <Link href="/" className="flex items-center w-full">
          <Logo />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50">Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <Collapsible key={item.title} asChild className="group/collapsible" defaultOpen={pathname.startsWith(item.url) || item.items?.some(sub => pathname === sub.url)}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title} isActive={pathname === item.url || (item.items?.some(sub => pathname === sub.url))}>
                      <item.icon className={item.iconColor} />
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={pathname === subItem.url}>
                            <Link href={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/admin/profile"}>
              <Link href="/admin/profile">
                <UserCircle className="text-blue-400" />
                <span>Admin Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-red-400 hover:text-red-300">
              <LogOut className="text-red-500" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
