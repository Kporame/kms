"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { 
  LayoutDashboard, 
  BookOpen, 
  FolderOpen, 
  Star, 
  History, 
  Settings, 
  LogOut,
  HelpCircle,
  Hash,
  Lightbulb,
  Trophy,
  Share2,
  ClipboardList,
  Shield,
  BarChart3,
  Briefcase,
  CheckCircle2,
  FileText,
  TrendingUp,
  Calendar,
  Globe
} from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useI18n } from "@/lib/i18n"

const menuItems = [
  // Common for everyone
  { titleKey: "menu.dashboard", icon: LayoutDashboard, url: "/", roles: ["Employee", "Manager", "Admin", "Executive"] },
  { titleKey: "menu.knowledge", icon: BookOpen, url: "/knowledge", roles: ["Employee", "Manager", "Admin", "Executive"] },
  { titleKey: "menu.recent", icon: History, url: "/recent", roles: ["Employee", "Manager", "Admin", "Executive"] },
  { titleKey: "menu.graph", icon: Share2, url: "/graph", roles: ["Employee", "Manager", "Admin", "Executive"] },
  { titleKey: "menu.community", icon: Hash, url: "/community", roles: ["Employee", "Manager", "Admin", "Executive"] },
  { titleKey: "menu.survey", icon: ClipboardList, url: "/survey", roles: ["Employee", "Manager", "Admin", "Executive"] },

  // Operational (Employee, Manager, Admin)
  { titleKey: "menu.innovation", icon: Lightbulb, url: "/innovation", roles: ["Employee", "Manager", "Admin"] },
  { titleKey: "menu.activities", icon: Calendar, url: "/activities", roles: ["Employee", "Manager", "Admin"] },
  { titleKey: "menu.challenge", icon: Trophy, url: "/challenge", roles: ["Employee", "Manager", "Admin"] },
  
  // Management (Manager, Admin)
  { titleKey: "menu.review", icon: CheckCircle2, url: "/review", roles: ["Manager", "Admin"] },
  { titleKey: "menu.team", icon: Briefcase, url: "/team", roles: ["Manager", "Admin"] },
  
  // Strategic (Executive, Admin)
  { titleKey: "menu.executive", icon: BarChart3, url: "/executive", roles: ["Executive", "Admin"] },
  { titleKey: "menu.reports", icon: FileText, url: "/reports", roles: ["Executive", "Admin"] },
]

const categoryItems = [
  { title: "Technical", icon: Hash, url: "/category/technical" },
  { title: "Human Resources", icon: Hash, url: "/category/hr" },
  { title: "Sales & Marketing", icon: Hash, url: "/category/sales" },
]

import { CommandPalette } from "@/components/command-palette"

export function AppSidebar() {
  const { user, logout } = useAuth()
  const { t, language, toggleLanguage } = useI18n()
  
  const filteredMenu = menuItems.filter(item => 
    !user || item.roles.includes(user.role)
  )

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b space-y-4 py-4">
        <a href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            K
          </div>
          <span className="truncate group-data-[collapsible=icon]:hidden">KMS Portal</span>
        </a>
        <div className="px-4 group-data-[collapsible=icon]:hidden">
          <CommandPalette />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("sidebar.menu")} ({user?.role || "Guest"})</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredMenu.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton asChild tooltip={t(item.titleKey)}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{t(item.titleKey)}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t("sidebar.tags")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {categoryItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          {user?.role === "Admin" && (
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={t("sidebar.admin")}>
                <a href="/admin">
                  <Shield />
                  <span>{t("sidebar.admin")}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={t("sidebar.settings")}>
              <a href="/settings">
                <Settings />
                <span>{t("sidebar.settings")}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={toggleLanguage} tooltip="Change Language">
              <Globe />
              <span>{language === 'th' ? 'English' : 'ภาษาไทย'}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem className="mt-4">
            <div className="px-2 py-1 mb-2 flex items-center gap-2 group-data-[collapsible=icon]:hidden bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                {user?.username?.[0].toUpperCase() || "U"}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold truncate">{user?.username || "User"}</span>
                <span className="text-[10px] text-slate-500 truncate">{user?.role || "Role"}</span>
              </div>
            </div>
            <SidebarMenuButton 
              onClick={logout} 
              className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut />
              <span>{t("sidebar.logout")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
