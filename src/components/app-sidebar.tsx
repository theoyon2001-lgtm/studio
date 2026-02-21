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
    items: [
      { title: "Platform Overview", url: "/" },
      { title: "Today's Sales", url: "/dashboard/sales" },
      { title: "System Alerts", url: "/dashboard/alerts" },
    ],
  },
  {
    title: "User Management",
    url: "/users",
    icon: Users,
    items: [
      { title: "All Users", url: "/users" },
      { title: "Company Managers", url: "/users/managers" },
      { title: "Organizers", url: "/users/organizers" },
      { title: "Customers", url: "/users/customers" },
      { title: "Role & Permission", url: "/users/permissions" },
    ],
  },
  {
    title: "Event Control",
    url: "/events",
    icon: Ticket,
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
    items: [
      { title: "Sales Reports", url: "/analytics" },
      { title: "Gross revenue  Net revenue  Commission breakdown", url: "/analytics/revenue" },
      { title: "Total events created  Total ticket sales  Refund ratio  Performance rating", url: "/analytics/organizers" },
      { title: "Purpose: Measure performance efficiency.  Calculated From:  Total website visitors  Number of ticket purchases  Helps understand marketing effectiveness.", url: "/analytics/conversion" },
    ],
  },
  {
    title: "Marketing",
    url: "/marketing",
    icon: Megaphone,
    items: [
      { title: "Create and manage discount codes:  Fixed discount  Percentage discount  Event-specific coupon  Expiry date control", url: "/marketing/promo-codes" },
      { title: "Launch marketing campaigns:  Email campaigns  SMS campaigns  Push notification campaigns  Target by segmentation", url: "/marketing" },
      { title: "Send real-time alerts:  Upcoming event reminder  Price drop alert  Registration closing soon", url: "/marketing/notifications" },
      { title: "Create reusable templates for: Ticket Confirmation Refund Confirmation Registration Closure Notice Payment Confirmation Payment Failed Notification Event Reminder Event Rescheduled Notice Event Cancellation Notice Invoice Notification Account Verification Password Reset Welcome Email Promotional Offer Announcement Early Bird Offer Notice Seat Upgrade Notification Waitlist Confirmation Organizer Approval Notification Support Ticket Acknowledgment Feedback Request Thank You Message", url: "/marketing/templates" },
    ],
  },
  {
    title: "Security & Risk",
    url: "/security",
    icon: ShieldAlert,
    items: [
      { title: "Suspicious Activity Monitor", url: "/security" },
      { title: "Detect suspicious activity:  Multiple failed payments  Unusual bulk purchases  Bot-like behavior", url: "/security/logs" },
      { title: "Track:  Login IP  Device usage  Location data", url: "/security/ip-logs" },
      { title: "Track admin-level actions:  Who edited events  Who approved payouts  Who changed commission rules", url: "/security/audit" },
      { title: "Automatic detection of:  Rapid ticket booking  Duplicate accounts  Abnormal refund requests", url: "/security/bot" },
    ],
  },
  {
    title: "System Settings",
    url: "/settings",
    icon: Settings,
    items: [
      { title: "Payment Gateway", url: "/settings/tax" },
      { title: "VAT percentage  Service charge total amount  Multi-currency support", url: "/settings/api" },
      { title: "Improve search engine visibility:  Meta title  Meta description  Sitemap  Open Graph tags", url: "/settings/seo" },
      { title: "Temporarily disable public access while allowing admin access.", url: "/settings/maintenance" },
      { title: "Manage third-party integrations:  SMS API  Email API  Payment API", url: "/settings/api-keys" },
      { title: "Daily backup  Weekly backup  Cloud storage backup", url: "/settings/backup" },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="h-16 flex items-center justify-center border-b border-sidebar-border/50">
        <Link href="/" className="flex items-center gap-2 px-4 group-data-[collapsible=icon]:px-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white font-bold">
            TF
          </div>
          <span className="font-headline font-bold text-xl group-data-[collapsible=icon]:hidden">TicketFlow</span>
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
                      <item.icon />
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
              <UserCircle />
              <span>Admin Profile</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-red-400 hover:text-red-300">
              <LogOut />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
