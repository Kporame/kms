"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Star, FileText, Clock, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function FavoritesPage() {
  const favorites = [
    { title: "คู่มือการใช้งานระบบ CRM", category: "Technical", lastEdited: "2 วันที่แล้ว" },
    { title: "นโยบายการลาหยุด", category: "HR", lastEdited: "1 สัปดาห์ที่แล้ว" },
    { title: "Brand Guidelines 2024", category: "Marketing", lastEdited: "1 เดือนที่แล้ว" },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" /> เอกสารที่ชื่นชอบ
            </h1>
          </header>

          <div className="p-6">
            <div className="grid gap-4">
              {favorites.length > 0 ? (
                favorites.map((item, index) => (
                  <Card key={index} className="hover:border-yellow-400 transition-colors cursor-pointer">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-50 text-yellow-600">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> แก้ไขเมื่อ {item.lastEdited}</span>
                          <Badge variant="secondary">{item.category}</Badge>
                        </div>
                      </div>
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                  <Star className="h-12 w-12 mb-4 opacity-20" />
                  <p>ยังไม่มีเอกสารที่ชื่นชอบ</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
