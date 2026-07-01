"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Search,
  Plus,
  BookOpen,
  Users,
  TrendingUp,
  Clock,
  FileText,
  LayoutDashboard,
  Bell,
  ChevronRight,
  Zap,
  Star,
  MessageSquare,
  Award,
  ArrowUpRight,
  Calendar
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner"
import { useAuth } from "@/lib/auth"
import { useI18n } from "@/lib/i18n"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function KnowledgeManagementDashboard() {
  const { user } = useAuth()
  const { t, language, toggleLanguage } = useI18n()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const stats = [
    { title: t("dashboard.stats.knowledge"), value: "2,450", change: "+12%", icon: BookOpen, color: "text-blue-600" },
    { title: t("dashboard.stats.innovation"), value: "124", change: "+5%", icon: Zap, color: "text-yellow-600" },
    { title: t("dashboard.stats.users"), value: "1,200", change: "Active", icon: Users, color: "text-green-600" },
  ]

  const trendingTopics = [
    "Generative AI", "Cybersecurity", "Agile Management", "Sustainability", "Cloud Computing"
  ]

  const recommended = [
    { title: t("mock.rec.1.title"), category: "Technical", views: "1.2k", author: "AI Team" },
    { title: t("mock.rec.2.title"), category: "Management", views: "850", author: "HR Dept" },
    { title: t("mock.rec.3.title"), category: "Soft Skills", views: "2.1k", author: "Internal Communications" },
  ]

  const activities = [
    { user: t("mock.act.1.user"), action: t("mock.act.1.action"), target: t("mock.act.1.target"), time: t("mock.act.1.time") },
    { user: t("mock.act.2.user"), action: t("mock.act.2.action"), target: t("mock.act.2.target"), time: t("mock.act.2.time") },
    { user: t("mock.act.3.user"), action: t("mock.act.3.action"), target: t("mock.act.3.target"), time: t("mock.act.3.time") },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-transparent">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/40 bg-white/40 px-6 backdrop-blur-xl">
            <SidebarTrigger className="lg:hidden" />
            <div className="flex flex-1 items-center gap-4">
              <form onSubmit={handleSearch} className="relative w-full max-w-md">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="search"
                  placeholder={t("dashboard.search.placeholder")}
                  className="h-10 w-full rounded-full bg-slate-100 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
            </div>
            <div className="ml-auto flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="font-bold hidden sm:flex"
                onClick={toggleLanguage}
              >
                {language === 'th' ? 'EN' : 'TH'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="relative h-10 w-10 rounded-full border-slate-200"
                onClick={() => toast.success(t("dashboard.toast.new_notif_title"), {
                  description: t("dashboard.toast.new_notif_desc"),
                })}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -right-0 -top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white border-2 border-white">3</span>
              </Button>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                {user?.username?.[0].toUpperCase() || "U"}
              </div>
            </div>
          </header>

          <div className="p-6 space-y-8 max-w-[1600px] mx-auto">
            {/* Banner Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-200 dark:shadow-none">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="space-y-4 max-w-xl text-center md:text-left">
                  <Badge className="bg-blue-400/30 text-white border-none hover:bg-blue-400/40 px-3 py-1">{t("dashboard.banner.tag")}</Badge>
                  <h1 className="text-3xl md:text-4xl font-bold leading-tight">{t("dashboard.banner.title")}</h1>
                  <p className="text-blue-100 text-sm md:text-base">{t("dashboard.banner.desc")}</p>
                  <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                    <Button className="bg-white text-blue-700 hover:bg-blue-50 rounded-xl px-8 font-bold shadow-lg shadow-blue-900/20 border-none">
                      {t("dashboard.banner.btn1")}
                    </Button>
                    <Button variant="outline" className="border-white border-2 text-blue-700 hover:bg-white hover:text-blue-700 rounded-xl px-8 font-bold transition-all">
                      {t("dashboard.banner.btn2")}
                    </Button>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="h-48 w-48 bg-white/10 rounded-full blur-3xl absolute -right-10 -top-10 animate-pulse" />
                  <Zap className="h-32 w-32 text-blue-200 opacity-20 rotate-12" />
                </div>
              </div>
            </div>

            {/* KPI Section */}
            <div className="grid gap-6 md:grid-cols-3">
              {stats.map((stat) => (
                <Card key={stat.title} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden group">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                      <div className="flex items-baseline gap-2">
                        <h3 className="text-2xl font-bold">{stat.value}</h3>
                        <span className={`text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-blue-500'}`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Access Menu */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" /> {t("dashboard.quick.title")}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {[
                  { label: t("dashboard.quick.submit"), icon: Plus, color: "bg-blue-500", url: "/knowledge" },
                  { label: t("dashboard.quick.bookmark"), icon: Star, color: "bg-orange-500", url: "/knowledge" },
                  { label: t("dashboard.quick.community"), icon: MessageSquare, color: "bg-indigo-500", url: "/community" },
                  { label: t("dashboard.quick.activity"), icon: Calendar, color: "bg-red-500", url: "/activities" },
                  { label: t("dashboard.quick.quiz"), icon: Trophy, color: "bg-yellow-500", url: "/challenge" },
                  { label: t("dashboard.quick.expert"), icon: Users, color: "bg-green-500", url: "/survey" },
                ].map((item, idx) => (
                  <button 
                    key={idx} 
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all group"
                    onClick={() => router.push(item.url)}
                  >
                    <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center text-white shadow-lg shadow-slate-200 group-hover:rotate-6 transition-transform`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Recommended Content */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Star className="h-5 w-5 text-orange-500" /> {t("dashboard.section.recommended")}
                  </h2>
                  <Button variant="link" className="text-blue-600 text-xs">{t("dashboard.section.viewAll")} <ChevronRight className="h-3 w-3" /></Button>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {recommended.map((item, idx) => (
                    <Card key={idx} className="border-none shadow-sm group cursor-pointer overflow-hidden">
                      <div className="h-2 w-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <CardHeader className="pb-2">
                        <Badge variant="outline" className="w-fit text-[10px]">{item.category}</Badge>
                        <CardTitle className="text-md group-hover:text-blue-600 transition-colors pt-2">{item.title}</CardTitle>
                        <CardDescription className="text-xs">{t("misc.by")} {item.author}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {item.views} {t("misc.views")}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 2 days ago</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* News Section */}
                <div className="space-y-4 pt-4">
                  <h2 className="text-lg font-bold">{t("dashboard.section.news")}</h2>
                  <div className="space-y-4">
                    {[
                      { title: t("mock.news.1.title"), date: "15 พ.ค. 2567", category: "System" },
                      { title: t("mock.news.2.title"), date: "12 พ.ค. 2567", category: "HR" }
                    ].map((news, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-50 hover:border-blue-100 transition-colors">
                        <div className="h-10 w-10 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                          <FileText className="h-5 w-5 text-slate-400" />
                        </div>
                        <div>
                          <Badge className="mb-1 text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200 border-none">{news.category}</Badge>
                          <h3 className="text-sm font-bold text-slate-800">{news.title}</h3>
                          <p className="text-[10px] text-slate-400 mt-1">{news.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trending Topics Section */}
                <div className="space-y-4 pt-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" /> {t("dashboard.section.trending")}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {trendingTopics.map((topic, idx) => (
                      <Badge key={idx} variant="secondary" className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 border-none cursor-pointer">
                        # {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Info: Activity Feed & Point Summary */}
              <div className="space-y-8">
                <Card className="border-none shadow-sm bg-white">
                  <CardHeader className="pb-2 border-b mb-4">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-500" /> {t("dashboard.section.activityFeed")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {activities.map((act, idx) => (
                      <div key={idx} className="flex gap-3 relative">
                        {idx !== activities.length - 1 && <div className="absolute left-[15px] top-[30px] w-0.5 h-[calc(100%-20px)] bg-slate-50" />}
                        <Avatar className="h-8 w-8 ring-2 ring-white">
                          <AvatarFallback className="text-[10px] bg-blue-50 text-blue-600 font-bold">{act.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-xs font-bold">{act.user}</p>
                          <p className="text-[10px] text-slate-500 leading-relaxed">
                            {act.action} <span className="font-bold text-slate-700">{act.target}</span>
                          </p>
                          <span className="text-[9px] text-slate-400">{act.time}</span>
                        </div>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full text-blue-600 text-xs py-0 h-8">{t("dashboard.activity.viewAll")}</Button>
                  </CardContent>
                </Card>

                {/* Point Summary Card */}
                <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-blue-50 overflow-hidden relative">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold">{t("dashboard.section.pointSummary")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-indigo-600">850</div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-500">KMS Points</span>
                        <div className="flex items-center gap-1 text-[10px] text-green-500 font-bold">
                          <ArrowUpRight className="h-3 w-3" /> +150 {t("dashboard.pointSummary.thisWeek")}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-white/60 rounded-xl backdrop-blur-sm border border-white/40">
                      <p className="text-[10px] font-bold text-slate-600">{t("dashboard.pointSummary.nextLevel")}</p>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-indigo-500 w-[75%]" />
                      </div>
                    </div>
                  </CardContent>
                  <Award className="absolute -right-4 -bottom-4 h-24 w-24 text-indigo-100 opacity-50 rotate-12" />
                </Card>

                {/* 4.4.2.4 My Badges Card */}
                <Card className="border-none shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> {t("dashboard.section.badges")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { name: "KM Explorer", color: "bg-blue-100 text-blue-600" },
                        { name: "Top Contributor", color: "bg-orange-100 text-orange-600" },
                        { name: "Fast Learner", color: "bg-green-100 text-green-600" },
                        { name: "Social Star", color: "bg-purple-100 text-purple-600" },
                      ].map((badge, idx) => (
                        <div key={idx} className={`px-2 py-1 rounded-md text-[9px] font-bold ${badge.color}`}>
                          {badge.name}
                        </div>
                      ))}
                    </div>
                    <Button variant="link" className="w-full text-blue-600 text-[10px] h-auto p-0 mt-3">{t("dashboard.badges.viewAll")}</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}

// Helper icons that were missing
function Trophy(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  )
}
