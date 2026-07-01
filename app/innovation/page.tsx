"use client"

import { useState } from "react"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Lightbulb, 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Clock, 
  ChevronRight,
  MoreVertical,
  BarChart3,
  Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { useAuth } from "@/lib/auth"

export default function InnovationPage() {
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [open, setOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setOpen(false)
      toast.success("ส่งไอเดียสำเร็จแล้ว!", {
        description: "ไอเดียของคุณถูกส่งไปให้คณะกรรมการพิจารณาแล้ว",
      })
    }, 1500)
  }

  const projects = [
    { 
      name: "AI-Powered Customer Support", 
      status: "In Progress", 
      progress: 65, 
      budget: "$50,000", 
      roi: "+25%",
      team: "Digital Transformation",
      trl: "TRL 6"
    },
    { 
      name: "Smart Inventory Tracking", 
      status: "Reviewing", 
      progress: 90, 
      budget: "$12,000", 
      roi: "+15%",
      team: "Logistics",
      trl: "TRL 8"
    },
    { 
      name: "Green Energy Initiative", 
      status: "Planning", 
      progress: 20, 
      budget: "$100,000", 
      roi: "+40%",
      team: "Operations",
      trl: "TRL 3"
    },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" /> Innovation Tank
            </h1>
            <div className="ml-auto flex items-center gap-2">
              {user?.role !== "Executive" && (
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-2 bg-yellow-500 hover:bg-yellow-600 text-white">
                      <Plus className="h-4 w-4" /> เสนอไอเดียนวัตกรรม
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <form onSubmit={handleSubmit}>
                      <DialogHeader>
                        <DialogTitle>เสนอไอเดียนวัตกรรมใหม่</DialogTitle>
                        <DialogDescription>
                          อธิบายไอเดียของคุณที่จะช่วยพัฒนาองค์กร ระบบจะเชื่อมโยงข้อมูลเข้าระบบ Corporate Innovation System (CIS) โดยอัตโนมัติ
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="title">ชื่อโครงการ / ไอเดีย</Label>
                          <Input id="title" placeholder="เช่น ระบบจัดการเอกสารอัตโนมัติ" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="department">หมวดหมู่ / แผนก</Label>
                          <Input id="department" placeholder="เช่น IT, HR, Operations" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="description">รายละเอียดและประโยชน์ที่จะได้รับ</Label>
                          <textarea 
                            id="description" 
                            className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="อธิบายว่าไอเดียนี้จะช่วยลดต้นทุน หรือเพิ่มรายได้อย่างไร..." 
                            required
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>ยกเลิก</Button>
                        <Button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-white gap-2" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          ) : (
                            <Send className="h-4 w-4" />
                          )}
                          {isSubmitting ? "กำลังส่งข้อมูล..." : "ส่งไอเดีย"}
                        </Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Innovation Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">โครงการทั้งหมด</CardTitle>
                  <Target className="h-4 w-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24 โครงการ</div>
                  <p className="text-xs text-slate-500">8 โครงการสำเร็จแล้ว</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">งบประมาณที่ใช้</CardTitle>
                  <DollarSign className="h-4 w-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$1.2M</div>
                  <p className="text-[10px] text-green-600 flex items-center gap-1 font-bold mt-1">
                    <TrendingUp className="h-3 w-3" /> Sync with ERP Oracle
                  </p>
                  <p className="text-[9px] text-slate-500 mt-1">ยอดเบิกจ่ายจริง เทียบงบประมาณอนุมัติ</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Estimated ROI</CardTitle>
                  <BarChart3 className="h-4 w-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+28% ROI</div>
                  <p className="text-xs text-slate-500">ผ่านเกณฑ์พิจารณาขยายผลโครงการ</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">ไอเดียใหม่เดือนนี้</CardTitle>
                  <Lightbulb className="h-4 w-4 text-slate-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12 ไอเดีย</div>
                  <p className="text-xs text-slate-500">รอการพิจารณา 5 ไอเดีย</p>
                </CardContent>
              </Card>
            </div>

            {/* Portfolio Overview */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Innovation Portfolio</CardTitle>
                  <CardDescription>รายการโครงการนวัตกรรมที่กำลังดำเนินการ</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ชื่อโครงการ</TableHead>
                        <TableHead>ทีม</TableHead>
                        <TableHead>ความคืบหน้า</TableHead>
                        <TableHead>TRL Level</TableHead>
                        <TableHead>สถานะ</TableHead>
                        <TableHead className="text-right">จัดการ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {projects.map((p) => (
                        <TableRow key={p.name}>
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell>{p.team}</TableCell>
                          <TableCell className="w-1/4">
                            <div className="space-y-1">
                              <div className="text-[10px] text-right">{p.progress}%</div>
                              <Progress value={p.progress} className="h-1" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-slate-50 text-[10px]">{p.trl}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={p.status === 'In Progress' ? 'default' : 'secondary'}>
                              {p.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Innovation Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Innovation Journey</CardTitle>
                  <CardDescription>ขั้นตอนการพัฒนานวัตกรรม</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      { step: "Idea Submission", date: "Phase 1", status: "completed" },
                      { step: "Feasibility Study", date: "Phase 2", status: "completed" },
                      { step: "Prototype Development", date: "Phase 3", status: "active" },
                      { step: "Beta Testing", date: "Phase 4", status: "pending" },
                      { step: "Full Implementation", date: "Phase 5", status: "pending" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 relative">
                        {idx !== 4 && <div className="absolute left-[15px] top-[30px] w-0.5 h-[calc(100%-20px)] bg-slate-100 dark:bg-slate-800" />}
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${item.status === 'completed' ? 'bg-green-100 border-green-200 text-green-600' : item.status === 'active' ? 'bg-blue-100 border-blue-200 text-blue-600' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                          {idx + 1}
                        </div>
                        <div className="flex flex-col">
                          <span className={`text-sm font-semibold ${item.status === 'active' ? 'text-blue-600' : 'text-slate-900'}`}>{item.step}</span>
                          <span className="text-xs text-slate-500">{item.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
