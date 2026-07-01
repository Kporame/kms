"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  TrendingUp, 
  Clock,
  ArrowRight,
  FileText,
  Lightbulb
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function TeamDashboardPage() {
  const pendingReviews = [
    { title: "นโยบายการลาหยุดประจำปี 2024", type: "Knowledge", submittedBy: "มานะ", date: "2 ชม. ที่แล้ว" },
    { title: "ระบบประหยัดพลังงานอัจฉริยะ", type: "Innovation", submittedBy: "สมศรี", date: "5 ชม. ที่แล้ว" },
  ]

  const teamMembers = [
    { name: "สมชาย", role: "Specialist", contributions: 12, activity: "Active now" },
    { name: "มานะ", role: "Junior", contributions: 5, activity: "2h ago" },
    { name: "สมศรี", role: "Senior", contributions: 24, activity: "Active now" },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" /> Team Dashboard
            </h1>
          </header>

          <div className="p-6 space-y-6">
            {/* Dept Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium uppercase text-slate-500">Department KM Index</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.4/10</div>
                  <Progress value={84} className="h-1 mt-2" />
                  <p className="text-[10px] text-green-500 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> +0.5 from last month
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium uppercase text-slate-500">Pending Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-500">{pendingReviews.length} รายการ</div>
                  <p className="text-[10px] text-slate-500 mt-1">ต้องดำเนินการภายใน 24 ชม.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-medium uppercase text-slate-500">Innovation Pipeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5 Ideas</div>
                  <p className="text-[10px] text-slate-500 mt-1">1 Idea in feasibility phase</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Review Queue */}
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-orange-500" /> งานที่ต้องอนุมัติ/รีวิว
                </h2>
                {pendingReviews.map((item, idx) => (
                  <Card key={idx} className="group hover:border-orange-200 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${item.type === 'Knowledge' ? 'bg-blue-50 text-blue-600' : 'bg-yellow-50 text-yellow-600'}`}>
                          {item.type === 'Knowledge' ? <FileText className="h-5 w-5" /> : <Lightbulb className="h-5 w-5" />}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold">{item.title}</h3>
                          <p className="text-xs text-slate-500">ส่งโดย {item.submittedBy} • {item.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="text-xs h-8">ดูรายละเอียด</Button>
                        <Button size="sm" className="text-xs h-8 bg-green-600 hover:bg-green-700">อนุมัติ</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Team Members */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" /> สมาชิกในทีม
                </h2>
                <Card>
                  <CardContent className="p-4 space-y-4">
                    {teamMembers.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between pb-4 last:pb-0 last:border-0 border-b">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">
                            {m.name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{m.name}</p>
                            <p className="text-[10px] text-slate-500">{m.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-blue-600">{m.contributions} Docs</p>
                          <p className={`text-[10px] ${m.activity === 'Active now' ? 'text-green-500' : 'text-slate-400'}`}>{m.activity}</p>
                        </div>
                      </div>
                    ))}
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
