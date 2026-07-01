"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { History, FileText, Clock, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function RecentPage() {
  const recentItems = [
    { title: "นโยบายความปลอดภัยไอที", category: "Security", viewedAt: "10 นาทีที่แล้ว" },
    { title: "ขั้นตอนการขอเบิกสวัสดิการ", category: "HR", viewedAt: "2 ชั่วโมงที่แล้ว" },
    { title: "คู่มือการใช้งานระบบ CRM", category: "Technical", viewedAt: "เมื่อวานนี้" },
    { title: "แผนการตลาดไตรมาส 3", category: "Marketing", viewedAt: "2 วันที่แล้ว" },
    { title: "สถาปัตยกรรมระบบคลาวด์", category: "Technical", viewedAt: "3 วันที่แล้ว" },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-blue-500" /> เอกสารล่าสุดที่เข้าชม
            </h1>
          </header>

          <div className="p-6">
            <div className="space-y-3">
              {recentItems.map((item, index) => (
                <Card key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900 dark:text-slate-100">{item.title}</h3>
                      <p className="text-xs text-slate-500">{item.category} • เข้าชมเมื่อ {item.viewedAt}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
