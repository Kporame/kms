"use client"

import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  FileText, 
  Download, 
  FileDown, 
  Calendar, 
  Filter,
  BarChart3,
  TrendingUp,
  Target,
  Loader2,
  FileSpreadsheet
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export default function ReportsPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [reports, setReports] = useState([
    { name: "KM ROI Performance Report Q1 2024", type: "PDF", size: "2.4 MB", date: "15 Apr 2024" },
    { name: "Innovation Portfolio Strategy Review", type: "PPTX", size: "15.8 MB", date: "10 Apr 2024" },
    { name: "Annual Knowledge Gap Analysis 2023", type: "PDF", size: "5.1 MB", date: "02 Jan 2024" },
    { name: "Department Productivity Benchmarking", type: "XLSX", size: "1.2 MB", date: "12 Mar 2024" },
  ])

  const handleGenerateReport = () => {
    setIsGenerating(true)
    toast.loading("กำลังประมวลผลข้อมูลและสร้างรายงานอัตโนมัติ...", { duration: 2000 })
    
    setTimeout(() => {
      setIsGenerating(false)
      const newReport = {
        name: `Executive Summary - ${new Date().toLocaleDateString('th-TH')}`,
        type: "PDF",
        size: "1.8 MB",
        date: "Today"
      }
      setReports([newReport, ...reports])
      toast.success("สร้างรายงานเรียบร้อยแล้ว!", {
        description: "ไฟล์ PDF พร้อมดาวน์โหลดแล้วในส่วน Recent Reports"
      })
    }, 2000)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" /> Strategic Reports
            </h1>
          </header>

          <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">รายงานเชิงกลยุทธ์</h2>
              <div className="flex gap-2">
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 gap-2 rounded-xl"
                  onClick={handleGenerateReport}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <FileDown className="h-4 w-4" />
                  )}
                  สร้างรายงานอัตโนมัติ (Mock 4.6.3)
                </Button>
                <Button variant="outline" className="gap-2 rounded-xl">
                  <FileSpreadsheet className="h-4 w-4" /> Export Excel
                </Button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="md:col-span-2 border-none shadow-sm">
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                  <CardDescription>รายงานล่าสุดที่พร้อมดาวน์โหลด</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reports.map((report, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors bg-white">
                        <div className="flex items-center gap-4">
                          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${report.type === 'PDF' ? 'bg-red-50 text-red-600' : report.type === 'XLSX' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                            {report.type === 'XLSX' ? <FileSpreadsheet className="h-5 w-5" /> : <FileDown className="h-5 w-5" />}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{report.name}</p>
                            <p className="text-[10px] text-slate-500">{report.date} • {report.size}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => toast.success(`กำลังดาวน์โหลด ${report.name}...`)}>
                          <Download className="h-4 w-4 text-slate-400" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-blue-600 text-white border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-sm">Knowledge Impact</CardTitle>
                    <CardDescription className="text-blue-100">ดัชนีผลกระทบองค์ความรู้</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold">A+</div>
                    <p className="text-[10px] mt-2 opacity-80">สูงกว่าค่าเฉลี่ยอุตสาหกรรม 12%</p>
                    <div className="mt-4 h-1 w-full bg-blue-400 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-[85%]" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Auto-Generated Insight</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Target className="h-4 w-4 text-blue-500 shrink-0 mt-1" />
                      <p className="text-xs text-slate-600">แผนก IT มีอัตราการสร้าง Knowledge สูงสุดในเดือนนี้</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-4 w-4 text-green-500 shrink-0 mt-1" />
                      <p className="text-xs text-slate-600">ROI จากนวัตกรรม Smart Energy เพิ่มขึ้น 15%</p>
                    </div>
                    <Button variant="link" className="w-full text-[10px] text-blue-600 p-0">ดู Insight ทั้งหมด</Button>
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
