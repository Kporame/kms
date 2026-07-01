"use client"

import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  ClipboardList, 
  Calendar as CalendarIcon, 
  MessageSquare, 
  CheckCircle2, 
  Plus,
  Clock,
  User,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

export default function SurveyConsultationPage() {
  const [selectedExpert, setSelectedExpert] = useState<any>(null)
  const [consultTopic, setConsultTopic] = useState("")

  const handleBooking = () => {
    toast.success(`นัดหมายกับ ${selectedExpert.name} เรียบร้อยแล้ว`, {
      description: `หัวข้อ: ${consultTopic || 'ปรึกษาทั่วไป'} | รอการยืนยันจากผู้เชี่ยวชาญ`
    })
    setSelectedExpert(null)
    setConsultTopic("")
  }
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-purple-600" /> Survey & Consultation
            </h1>
          </header>

          <div className="p-6">
            <Tabs defaultValue="surveys" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
                <TabsTrigger value="surveys" className="gap-2"><ClipboardList className="h-4 w-4" /> แบบสำรวจ (Survey)</TabsTrigger>
                <TabsTrigger value="consultation" className="gap-2"><CalendarIcon className="h-4 w-4" /> ปรึกษาผู้เชี่ยวชาญ</TabsTrigger>
              </TabsList>

              <TabsContent value="surveys" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold">แบบสำรวจความพึงพอใจและองค์ความรู้</h2>
                  <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> สร้างแบบสำรวจใหม่</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    { title: "ความพึงพอใจการใช้ KM Portal", status: "Active", responses: 124, deadline: "30 May 2024" },
                    { title: "สำรวจความต้องการอบรม AI", status: "Active", responses: 45, deadline: "15 June 2024" },
                    { title: "ประเมินผลโครงการนวัตกรรม Q1", status: "Closed", responses: 89, deadline: "1 May 2024" },
                    { title: "แบบสอบถามวัฒนธรรมองค์กร", status: "Draft", responses: 0, deadline: "TBD" },
                  ].map((s, idx) => (
                    <Card key={idx} className="hover:border-purple-300 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex justify-between items-center">
                        <div className="space-y-1">
                          <h3 className="font-semibold">{s.title}</h3>
                          <p className="text-xs text-slate-500">การตอบกลับ: {s.responses} | สิ้นสุด: {s.deadline}</p>
                        </div>
                        <Badge variant={s.status === 'Active' ? 'default' : s.status === 'Closed' ? 'destructive' : 'outline'} className={s.status === 'Active' ? 'bg-green-500' : ''}>
                          {s.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="consultation" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  {/* Expert Booking */}
                  <div className="md:col-span-2 space-y-4">
                    <h2 className="text-lg font-bold">นัดหมายผู้เชี่ยวชาญ (Expert Consultation)</h2>
                    <div className="grid gap-4">
                      {[
                        { name: "Dr. Mana S.", role: "AI & Innovation Expert", available: "Mon, Wed", rating: 4.9 },
                        { name: "Khun Wipha R.", role: "KM Strategy Specialist", available: "Tue, Thu", rating: 4.8 },
                        { name: "Khun Wichai J.", role: "Technical Cloud Lead", available: "Friday", rating: 4.7 },
                      ].map((expert, idx) => (
                        <Card key={idx} className="group hover:shadow-md transition-all">
                          <CardContent className="p-4 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                              {expert.name[4]}{expert.name[5]}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold">{expert.name}</h3>
                              <p className="text-xs text-slate-500">{expert.role} • {expert.available}</p>
                            </div>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="group-hover:bg-purple-600 group-hover:text-white transition-colors"
                              onClick={() => setSelectedExpert(expert)}
                            >
                              จองคิวนัดหมาย
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* My Bookings */}
                  <Card className="h-fit">
                    <CardHeader>
                      <CardTitle className="text-sm">การนัดหมายของฉัน</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="border-l-2 border-purple-500 pl-4 space-y-1">
                        <p className="text-sm font-bold">Innovation Strategy Session</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1"><Clock className="h-3 w-3" /> 22 May, 10:00 AM</p>
                        <Badge variant="secondary" className="text-[10px]">Confirmed</Badge>
                      </div>
                      <div className="border-l-2 border-slate-200 pl-4 space-y-1 opacity-50">
                        <p className="text-sm font-bold">Cloud Migration Review</p>
                        <p className="text-xs text-slate-500">15 May, 02:00 PM</p>
                        <Badge variant="outline" className="text-[10px]">Completed</Badge>
                      </div>
                      <Button variant="link" className="w-full text-xs p-0 text-slate-500">ดูทั้งหมด</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Expert Booking Dialog */}
          <Dialog open={!!selectedExpert} onOpenChange={(open) => !open && setSelectedExpert(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>นัดหมายผู้เชี่ยวชาญ</DialogTitle>
                <DialogDescription>
                  คุณกำลังนัดหมายปรึกษากับ {selectedExpert?.name} ({selectedExpert?.role})
                </DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">หัวข้อที่ต้องการปรึกษา</label>
                  <Textarea 
                    placeholder="ระบุรายละเอียดสั้นๆ เพื่อให้ผู้เชี่ยวชาญเตรียมตัว..." 
                    value={consultTopic}
                    onChange={(e) => setConsultTopic(e.target.value)}
                    className="min-h-[100px] rounded-xl"
                  />
                </div>
                <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 flex items-center gap-3">
                  <CalendarIcon className="h-5 w-5 text-purple-600" />
                  <div className="text-xs">
                    <p className="font-bold text-purple-900">ช่วงเวลาที่ว่าง</p>
                    <p className="text-purple-700">{selectedExpert?.available}</p>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedExpert(null)}>ยกเลิก</Button>
                <Button className="bg-purple-600 hover:bg-purple-700" onClick={handleBooking}>ยืนยันการนัดหมาย</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </SidebarProvider>
  )
}
