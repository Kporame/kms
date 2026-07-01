"use client"

import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Calendar, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  Plus,
  ArrowRight,
  ClipboardList,
  UserCheck,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"
import { useAuth } from "@/lib/auth"

export default function KMActivitiesPage() {
  const { user } = useAuth()
  const isAdmin = user?.role === "Admin" || user?.role === "Manager"

  const events = [
    {
      id: 1,
      title: "KM Contest 2024: Innovation for All",
      date: "15 พ.ค. - 30 มิ.ย. 2567",
      status: "Open",
      participants: 45,
      description: "ประกวดผลงานนวัตกรรมเพื่อเพิ่มประสิทธิภาพการทำงาน",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400&h=200"
    },
    {
      id: 2,
      title: "Workshop: Generative AI in Workplace",
      date: "20 มิ.ย. 2567",
      status: "Upcoming",
      participants: 120,
      description: "เรียนรู้การใช้ AI ช่วยงานเอกสารและการวิเคราะห์ข้อมูล",
      image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=400&h=200"
    }
  ]

  const mySubmissions = [
    {
      id: "SUB-001",
      activity: "KM Contest 2024",
      title: "ระบบบันทึกความรู้ด้วยเสียง AI",
      status: "Revision Required",
      feedback: "กรุณาเพิ่มรายละเอียดเรื่องการรักษาความปลอดภัยของข้อมูล",
      date: "10 พ.ค. 2567",
      progress: 60
    },
    {
      id: "SUB-002",
      activity: "Knowledge Sharing Day",
      title: "เทคนิคการสอนงานแบบ Mentoring",
      status: "Approved",
      feedback: "ผลงานดีเยี่ยม พร้อมเผยแพร่สู่คลังความรู้",
      date: "2 พ.ค. 2567",
      progress: 100
    }
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-transparent">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/40 bg-white/40 px-6 backdrop-blur-xl">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2 text-red-600">
              <Calendar className="h-5 w-5" /> Activity Center
            </h1>
            {isAdmin && (
              <div className="ml-auto">
                <Button className="bg-red-600 hover:bg-red-700 gap-2 rounded-xl shadow-lg shadow-red-100">
                  <Plus className="h-4 w-4" /> สร้างกิจกรรมใหม่
                </Button>
              </div>
            )}
          </header>

          <div className="p-6 space-y-8">
            {/* 4.4.4.4 Activity Dashboard Summary */}
            <div className="grid gap-6 md:grid-cols-4">
              <Card className="border-none shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">กิจกรรมที่เข้าร่วม</p>
                    <h3 className="text-xl font-bold">12</h3>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">ผ่านการอนุมัติ</p>
                    <h3 className="text-xl font-bold">8</h3>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">คะแนนสะสมกิจกรรม</p>
                    <h3 className="text-xl font-bold">450</h3>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">อันดับในองค์กร</p>
                    <h3 className="text-xl font-bold">#24</h3>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="events" className="w-full">
              <TabsList className="bg-white border p-1 rounded-xl h-11">
                <TabsTrigger value="events" className="rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white">กิจกรรมทั้งหมด</TabsTrigger>
                <TabsTrigger value="my-submissions" className="rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white">ผลงานของฉัน</TabsTrigger>
                {isAdmin && <TabsTrigger value="admin" className="rounded-lg data-[state=active]:bg-slate-800 data-[state=active]:text-white">Admin Management</TabsTrigger>}
              </TabsList>

              {/* 4.4.4.2 Registration & Submission */}
              <TabsContent value="events" className="mt-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {events.map((event) => (
                    <Card key={event.id} className="overflow-hidden border-none shadow-sm group hover:shadow-md transition-all">
                      <div className="h-40 overflow-hidden relative">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <Badge className="absolute top-3 right-3 bg-white/90 text-red-600 border-none backdrop-blur-sm">{event.status}</Badge>
                      </div>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-md font-bold leading-tight">{event.title}</CardTitle>
                        <CardDescription className="text-xs flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {event.date}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-xs text-slate-500 line-clamp-2">{event.description}</p>
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] text-slate-400 font-medium">{event.participants} คนเข้าร่วมแล้ว</span>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg">รายละเอียด</Button>
                            <Button size="sm" className="h-8 text-[10px] rounded-lg bg-red-600">ลงทะเบียน</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* 4.4.4.3 Tracking & Status & Feedback */}
              <TabsContent value="my-submissions" className="mt-6">
                <div className="space-y-4">
                  {mySubmissions.map((sub) => (
                    <Card key={sub.id} className="border-none shadow-sm overflow-hidden">
                      <div className="flex flex-col md:flex-row">
                        <div className={`w-2 shrink-0 ${sub.status === 'Approved' ? 'bg-green-500' : 'bg-orange-500'}`} />
                        <CardContent className="p-6 flex-1">
                          <div className="flex flex-col md:flex-row justify-between gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-[10px] font-bold">{sub.activity}</Badge>
                                <span className="text-[10px] text-slate-400">{sub.id} • {sub.date}</span>
                              </div>
                              <h3 className="font-bold text-lg">{sub.title}</h3>
                              <div className="flex items-center gap-2">
                                {sub.status === 'Approved' ? (
                                  <Badge className="bg-green-100 text-green-700 border-none gap-1 py-1">
                                    <CheckCircle2 className="h-3 w-3" /> {sub.status}
                                  </Badge>
                                ) : (
                                  <Badge className="bg-orange-100 text-orange-700 border-none gap-1 py-1">
                                    <AlertCircle className="h-3 w-3" /> {sub.status}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="md:w-64 space-y-3">
                              <div className="flex justify-between text-[10px] font-bold">
                                <span>สถานะปัจจุบัน</span>
                                <span>{sub.progress}%</span>
                              </div>
                              <Progress value={sub.progress} className="h-2" />
                              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <p className="text-[10px] font-bold flex items-center gap-1 text-slate-700">
                                  <MessageSquare className="h-3 w-3" /> ข้อเสนอแนะ (Feedback)
                                </p>
                                <p className="text-[10px] text-slate-500 mt-1 italic">"{sub.feedback}"</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* 4.4.4.1 Admin Activity Management */}
              <TabsContent value="admin" className="mt-6">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>Activity Management Dashboard</CardTitle>
                    <CardDescription>สำหรับผู้ดูแลระบบจัดการกิจกรรมและประเมินผลงาน</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 md:grid-cols-3">
                      <Card className="bg-slate-900 text-white border-none">
                        <CardContent className="p-6 space-y-4">
                          <h4 className="text-sm font-bold opacity-80 uppercase tracking-widest">Active Activities</h4>
                          <div className="text-4xl font-bold">04</div>
                          <p className="text-xs opacity-60">กำลังดำเนินการอยู่ในขณะนี้</p>
                          <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 text-xs gap-2">
                             จัดการทั้งหมด <ArrowRight className="h-4 w-4" />
                          </Button>
                        </CardContent>
                      </Card>
                      <Card className="bg-slate-50 border-none">
                        <CardContent className="p-6 space-y-4 text-slate-900">
                          <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Participants</h4>
                          <div className="text-4xl font-bold">842</div>
                          <p className="text-xs text-slate-400">จำนวนพนักงานที่เข้าร่วมกิจกรรมทั้งหมด</p>
                          <div className="flex -space-x-2">
                             {[1,2,3,4,5].map(i => <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-200" />)}
                             <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-400">+800</div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-slate-50 border-none">
                        <CardContent className="p-6 space-y-4 text-slate-900">
                          <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">New Submissions</h4>
                          <div className="text-4xl font-bold">12</div>
                          <p className="text-xs text-slate-400">ผลงานใหม่ที่รอการตรวจสอบ (Review Required)</p>
                          <Button className="w-full bg-slate-800 text-white text-xs gap-2">
                             <ClipboardList className="h-4 w-4" /> ไปหน้าตรวจสอบ
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
