"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Eye, 
  FileText, 
  Lightbulb,
  Search,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useState } from "react"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

export default function ReviewCenterPage() {
  const [selectedItem, setSelectedItem] = useState<{id: string, action: string} | null>(null)
  const [feedback, setFeedback] = useState("")

  const pendingItems = [
    { id: "REV-001", title: "คู่มือความปลอดภัยไซเบอร์ 2024", type: "Knowledge", submittedBy: "สมชาย ใจดี", date: "2 ชม. ที่แล้ว", priority: "High" },
    { id: "REV-002", title: "โครงการประหยัดพลังงานในสำนักงาน", type: "Innovation", submittedBy: "วิภา สุขสันต์", date: "5 ชม. ที่แล้ว", priority: "Medium" },
    { id: "REV-003", title: "เทคนิคการใช้งาน AI ในการวิเคราะห์ข้อมูล", type: "Knowledge", submittedBy: "มานะ อดทน", date: "1 วันที่แล้ว", priority: "Low" },
  ]

  const handleConfirmAction = () => {
    if (!selectedItem) return
    toast.success(`ดำเนินการ ${selectedItem.action} สำหรับ ${selectedItem.id} เรียบร้อยแล้ว`, {
      description: `แจ้งเตือนไปยังผู้รับผิดชอบแล้ว: ${feedback || 'ไม่มีข้อเสนอแนะ'}`
    })
    setSelectedItem(null)
    setFeedback("")
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-orange-600" /> Review Center
            </h1>
          </header>

          <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                <Input placeholder="ค้นหารายการที่ต้องรีวิว..." className="pl-9" />
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" /> ตัวกรอง
              </Button>
            </div>

            <div className="grid gap-4">
              {pendingItems.map((item) => (
                <Card key={item.id} className="hover:border-blue-300 transition-all group shadow-sm">
                  <CardContent className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shadow-sm ${item.type === 'Knowledge' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-yellow-50 text-yellow-600 border border-yellow-100'}`}>
                        {item.type === 'Knowledge' ? <FileText className="h-6 w-6" /> : <Lightbulb className="h-6 w-6" />}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px] py-0">{item.id}</Badge>
                          <Badge className={item.priority === 'High' ? 'bg-red-100 text-red-600 hover:bg-red-100' : item.priority === 'Medium' ? 'bg-orange-100 text-orange-600 hover:bg-orange-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}>
                            {item.priority}
                          </Badge>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                        <p className="text-xs text-slate-500">โดย {item.submittedBy} • {item.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Button variant="outline" size="sm" className="flex-1 md:flex-none gap-2">
                        <Eye className="h-4 w-4" /> ดูเนื้อหา
                      </Button>
                      <div className="flex items-center gap-2 border-l pl-2 ml-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-9 w-9 p-0 text-orange-600 hover:bg-orange-50 border-orange-200"
                          title="Request Revision"
                          onClick={() => setSelectedItem({id: item.id, action: "ขอแก้ไข (Revision)"})}
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-9 w-9 p-0 text-red-600 hover:bg-red-50 border-red-200"
                          title="Reject"
                          onClick={() => setSelectedItem({id: item.id, action: "ไม่อนุมัติ (Reject)"})}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="h-9 px-4 bg-green-600 hover:bg-green-700 text-white gap-2 shadow-sm"
                          onClick={() => setSelectedItem({id: item.id, action: "อนุมัติ (Approve)"})}
                        >
                          <CheckCircle2 className="h-4 w-4" /> อนุมัติ
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Feedback Dialog */}
          <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {selectedItem?.action} - {selectedItem?.id}
                </DialogTitle>
                <DialogDescription>
                  กรุณาระบุข้อเสนอแนะหรือเหตุผลเพื่อให้ผู้ส่งผลงานนำไปปรับปรุง
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Textarea 
                  placeholder="พิมพ์ข้อความของคุณที่นี่..." 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="min-h-[100px] rounded-xl"
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedItem(null)}>ยกเลิก</Button>
                <Button 
                  className={selectedItem?.action === "อนุมัติ (Approve)" ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}
                  onClick={handleConfirmAction}
                >
                  ยืนยันดำเนินการ
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </SidebarProvider>
  )
}
