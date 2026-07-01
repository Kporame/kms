"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight,
  PieChart as PieChartIcon,
  Download,
  FileSpreadsheet
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts"

const kmData = [
  { name: "Jan", documents: 400, usage: 240 },
  { name: "Feb", documents: 300, usage: 139 },
  { name: "Mar", documents: 200, usage: 980 },
  { name: "Apr", documents: 278, usage: 390 },
  { name: "May", documents: 189, usage: 480 },
  { name: "Jun", documents: 239, usage: 380 },
]

const innovationData = [
  { name: "แผนก IT", value: 45 },
  { name: "แผนก HR", value: 25 },
  { name: "แผนก Marketing", value: 20 },
  { name: "แผนก Operations", value: 15 },
  { name: "แผนก Sales", value: 30 },
  { name: "แผนก Finance", value: 12 },
  { name: "แผนก R&D", value: 50 },
  { name: "แผนก Customer Service", value: 18 }
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d", "#ffc658", "#d0ed57"]

export default function ExecutivePage() {
  const exportToExcel = () => {
    toast.success("กำลังสร้างรายงาน Excel...", {
      description: "กำลังเตรียมข้อมูลสำหรับการดาวน์โหลด"
    });
    
    // Create CSV content from kmData
    let csvContent = "Month,Documents Created,Active Usage\n";
    kmData.forEach(row => {
      csvContent += `${row.name},${row.documents},${row.usage}\n`;
    });

    // Create a Blob and trigger download
    setTimeout(() => {
      const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' }); // \uFEFF is for UTF-8 BOM so Excel opens it correctly
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "km_performance_report.csv");
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("ดาวน์โหลดสำเร็จ");
    }, 1000);
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-transparent">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/40 bg-white/40 px-6 backdrop-blur-xl">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" /> Executive Overview
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                onClick={exportToExcel}
              >
                <FileSpreadsheet className="h-4 w-4" /> ส่งออก Excel
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2"
                onClick={() => {
                  toast.success("กำลังสร้างรายงาน PDF...", {
                    description: "การดาวน์โหลดจะเริ่มขึ้นในไม่ช้า"
                  });
                  setTimeout(() => {
                    window.print();
                  }, 1500);
                }}
              >
                <Download className="h-4 w-4" /> ส่งออกรายงาน PDF
              </Button>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">ความก้าวหน้ากิจกรรม KM</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">85%</div>
                  <div className="flex items-center text-xs text-green-500 mt-1">
                    <ArrowUpRight className="h-3 w-3 mr-1" /> สำเร็จตามเป้าหมาย (On Track)
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">นวัตกรรมที่ถูกนำเสนอ (ไอเดีย)</CardTitle>
                  <Target className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">124 โครงการ</div>
                  <div className="flex items-center text-xs text-green-500 mt-1">
                    <ArrowUpRight className="h-3 w-3 mr-1" /> +12 โครงการ จากเดือนที่แล้ว
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">อัตราการมีส่วนร่วมของพนักงาน</CardTitle>
                  <Users className="h-4 w-4 text-indigo-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,452 คน</div>
                  <div className="flex items-center text-xs text-green-500 mt-1">
                    <ArrowUpRight className="h-3 w-3 mr-1" /> คิดเป็น 92% ขององค์กร
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">จำนวนคลังความรู้สะสม</CardTitle>
                  <PieChartIcon className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4,200 รายการ</div>
                  <div className="flex items-center text-xs text-green-500 mt-1">
                    <ArrowUpRight className="h-3 w-3 mr-1" /> เพิ่มขึ้น 15% ในไตรมาสนี้
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>สรุปความก้าวหน้ากิจกรรม KM</CardTitle>
                  <CardDescription>เปรียบเทียบจำนวนเอกสารและการใช้งานจริง</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={kmData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="documents" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="usage" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>สัดส่วนแนวคิดนวัตกรรมตามแผนก</CardTitle>
                  <CardDescription>สรุปสถานะการนำเสนอนวัตกรรมแยกตามหน่วยงาน</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={innovationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {innovationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex flex-col gap-2 ml-4">
                    {innovationData.map((item, index) => (
                      <div key={item.name} className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                        <span className="text-slate-500">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Strategy Table & Approvals */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>สรุปสถานะความก้าวหน้าโครงการนวัตกรรม (ตาราง)</CardTitle>
                  <CardDescription>ความคืบหน้าของโครงการเชิงกลยุทธ์ตามเป้าหมายองค์กร</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { target: "Digital Transformation", goal: "90%", actual: "85%", status: "On Track" },
                      { target: "Operational Excellence", goal: "100%", actual: "72%", status: "At Risk" },
                      { target: "Customer Centricity", goal: "80%", actual: "82%", status: "Completed" },
                      { target: "Talent Development", goal: "95%", actual: "92%", status: "On Track" },
                    ].map((kpi, idx) => (
                      <div key={idx} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                        <div>
                          <p className="font-semibold">{kpi.target}</p>
                          <p className="text-xs text-slate-500">เป้าหมาย: {kpi.goal}</p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm font-bold">{kpi.actual}</p>
                            <p className="text-[10px] text-slate-400">ปัจจุบัน</p>
                          </div>
                          <Badge variant={kpi.status === 'At Risk' ? 'destructive' : kpi.status === 'Completed' ? 'default' : 'secondary'} className={kpi.status === 'Completed' ? 'bg-green-500' : ''}>
                            {kpi.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-200 bg-blue-50/30">
                <CardHeader>
                  <CardTitle className="text-blue-700 flex items-center gap-2">
                    <Target className="h-4 w-4" /> Strategic Approvals
                  </CardTitle>
                  <CardDescription>รายการกลยุทธ์ที่รอการตัดสินใจจากผู้บริหาร</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-white rounded-lg border border-blue-100 shadow-sm">
                    <p className="text-xs font-bold">แผนงบประมาณนวัตกรรม 2025</p>
                    <p className="text-[10px] text-slate-500 mt-1">ต้องการการอนุมัติวงเงิน $2.5M</p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="flex-1 h-7 text-[10px]">ดูเอกสาร</Button>
                      <Button size="sm" className="flex-1 h-7 text-[10px] bg-blue-600">อนุมัติ</Button>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-blue-100 shadow-sm opacity-60">
                    <p className="text-xs font-bold">ทิศทาง KM ประจำปี</p>
                    <p className="text-[10px] text-slate-500 mt-1">อนุมัติแล้วเมื่อ 2 วันก่อน</p>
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
