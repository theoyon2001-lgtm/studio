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
  UserCircle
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

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    iconColor: "text-indigo-500",
    items: [
      { title: "Platform Overview", url: "/" },
      { title: "Manager Dashboard", url: "/manager" },
      { title: "Today's Sales", url: "/dashboard/sales" },
      { title: "System Alerts", url: "/dashboard/alerts" },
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
      { title: "Payment Gateway", url: "/settings/tax" },
      { title: "Tax and currency", url: "/settings/api" },
      { title: "SEO", url: "/settings/seo" },
      { title: "Maintenance Mode", url: "/settings/maintenance" },
      { title: "API", url: "/settings/api-keys" },
      { title: "Backup Database", url: "/settings/backup" },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16 flex items-center justify-center border-b border-sidebar-border/50">
        <Link href="/" className="flex items-center gap-2 px-4 group-data-[collapsible=icon]:px-0">
          <span className="font-headline font-bold text-xl group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:bg-accent group-data-[collapsible=icon]:text-white group-data-[collapsible=icon]:rounded-lg group-data-[collapsible=icon]:text-sm">
            <span className="group-data-[collapsible=icon]:hidden">TicketFlow</span>
            <span className="hidden group-data-[collapsible=icon]:block">TF</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/50">Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <Collapsible key={item.title} asChild className="group/collapsible">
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
            <SidebarMenuButton>
              <UserCircle className="text-blue-400" />
              <span>Admin Profile</span>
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
