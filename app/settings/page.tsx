import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Settings, User, Bell, Shield, Activity, Award, BookOpen, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
              <User className="h-5 w-5" /> โปรไฟล์ผู้ใช้งาน (User Profile)
            </h1>
          </header>

          <div className="p-6 max-w-5xl mx-auto">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8 bg-slate-100 rounded-xl p-1">
                <TabsTrigger value="profile" className="gap-2 rounded-lg"><User className="h-4 w-4" /> โปรไฟล์ส่วนตัว</TabsTrigger>
                <TabsTrigger value="activity" className="gap-2 rounded-lg"><Activity className="h-4 w-4" /> ประวัติกิจกรรม</TabsTrigger>
                <TabsTrigger value="notifications" className="gap-2 rounded-lg"><Bell className="h-4 w-4" /> แจ้งเตือน</TabsTrigger>
                <TabsTrigger value="security" className="gap-2 rounded-lg"><Shield className="h-4 w-4" /> ความปลอดภัย</TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="md:col-span-2 border-none shadow-sm">
                    <CardHeader>
                      <CardTitle>ข้อมูลส่วนตัว (User Profile)</CardTitle>
                      <CardDescription>ข้อมูลที่เชื่อมโยงกับระบบ ERP Oracle</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-6 mb-6">
                        <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600 ring-4 ring-blue-50">
                          สมชาย
                        </div>
                        <div>
                          <h2 className="text-xl font-bold">สมชาย ใจดี</h2>
                          <p className="text-sm text-slate-500">รหัสพนักงาน: EMP-2024001</p>
                          <span className="inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-md bg-green-100 text-green-700 text-[10px] font-bold">
                            <Shield className="h-3 w-3" /> ยืนยันตัวตนแล้ว (Oracle ERP)
                          </span>
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="name">ชื่อ-นามสกุล</Label>
                        <Input id="name" defaultValue="สมชาย ใจดี" readOnly className="bg-slate-50" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">อีเมลองค์กร</Label>
                        <Input id="email" type="email" defaultValue="somchai@company.com" readOnly className="bg-slate-50" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="role">แผนก / ตำแหน่ง</Label>
                        <Input id="role" defaultValue="IT / Senior Knowledge Specialist" readOnly className="bg-slate-50" />
                      </div>
                    </CardContent>
                  </Card>

                  <div className="space-y-6">
                    <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-blue-50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                          <Award className="h-4 w-4 text-indigo-500" /> สถิติการเรียนรู้
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                          <span className="text-xs text-slate-500">คะแนนสะสม (KMS Points)</span>
                          <span className="font-bold text-indigo-600">850</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2">
                          <span className="text-xs text-slate-500">จำนวนเอกสารที่อ่าน</span>
                          <span className="font-bold">42</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-500">จำนวนการแชร์ความรู้</span>
                          <span className="font-bold text-emerald-600">5</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                          <Award className="h-4 w-4 text-yellow-500 fill-yellow-500" /> เหรียญรางวัล (Badges)
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          <div className="px-2 py-1 rounded-md text-[9px] font-bold bg-blue-100 text-blue-600">KM Explorer</div>
                          <div className="px-2 py-1 rounded-md text-[9px] font-bold bg-orange-100 text-orange-600">Top Contributor</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="activity">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>ประวัติการเข้าร่วมกิจกรรม (Activity History)</CardTitle>
                    <CardDescription>ประวัติการเข้าชมเอกสาร ทำแบบทดสอบ และแลกเปลี่ยนความรู้ในระบบ</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-4">
                    <div className="relative border-l-2 border-slate-100 ml-4 space-y-6">
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-blue-500 border-4 border-white shadow-sm" />
                        <p className="text-sm font-bold">แชร์ความคิดเห็นในฟอรั่ม</p>
                        <p className="text-xs text-slate-500 mt-1">หัวข้อ: เทคนิคการใช้ AI ในการทำงาน</p>
                        <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1"><Clock className="h-3 w-3" /> วันนี้, 14:30 น.</p>
                      </div>
                      
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm" />
                        <p className="text-sm font-bold">ผ่านแบบทดสอบ (Challenge)</p>
                        <p className="text-xs text-slate-500 mt-1">บทเรียน: นโยบายความปลอดภัยข้อมูลองค์กร (+50 Points)</p>
                        <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1"><Clock className="h-3 w-3" /> เมื่อวานนี้, 10:15 น.</p>
                      </div>

                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-indigo-500 border-4 border-white shadow-sm" />
                        <p className="text-sm font-bold">เข้าอ่านเอกสาร (Knowledge View)</p>
                        <p className="text-xs text-slate-500 mt-1">คู่มือการใช้งานระบบ ERP เบื้องต้น</p>
                        <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1"><Clock className="h-3 w-3" /> 15 พ.ค. 2567, 09:00 น.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications">
                <Card>
                  <CardHeader>
                    <CardTitle>การแจ้งเตือน</CardTitle>
                    <CardDescription>เลือกวิธีกระบวนการแจ้งเตือนที่คุณต้องการ</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>แจ้งเตือนเมื่อมีการอัปเดตเอกสาร</Label>
                        <p className="text-sm text-slate-500">รับการแจ้งเตือนเมื่อเอกสารที่คุณติดตามมีการแก้ไข</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>สรุปรายสัปดาห์</Label>
                        <p className="text-sm text-slate-500">รับอีเมลสรุปความรู้ใหม่ประจำสัปดาห์</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>แจ้งเตือนความคิดเห็น</Label>
                        <p className="text-sm text-slate-500">รับการแจ้งเตือนเมื่อมีคนแสดงความคิดเห็นในเอกสารของคุณ</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>ความปลอดภัย</CardTitle>
                    <CardDescription>จัดการการเข้าถึงและการป้องกันบัญชี</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="current-password">รหัสผ่านปัจจุบัน</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="new-password">รหัสผ่านใหม่</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <Button variant="outline" className="mt-4">เปลี่ยนรหัสผ่าน</Button>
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
