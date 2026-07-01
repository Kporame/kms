"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Search, 
  Sparkles, 
  FileText, 
  ArrowRight, 
  Lightbulb, 
  MessageCircle,
  BrainCircuit
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SemanticSearchPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                defaultValue="นโยบายการรักษาความปลอดภัยข้อมูล"
                className="w-full bg-slate-100 pl-9 dark:bg-slate-800 border-blue-200"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Sparkles className="h-4 w-4" /> AI Search
            </Button>
          </header>

          <div className="p-6 space-y-8">
            {/* AI Summary / Semantic Answer */}
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-100 dark:border-blue-900">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <BrainCircuit className="h-5 w-5" /> AI Semantic Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  จากการค้นหาพบว่า **นโยบายความปลอดภัยข้อมูล (Information Security Policy)** ขององค์กรครอบคลุมประโยคหลัก 3 ประการคือ การรักษาความลับ (Confidentiality), ความถูกต้อง (Integrity) และความพร้อมใช้ (Availability) โดยมีการอัปเดตล่าสุดเมื่อวันที่ 12 พฤษภาคม 2024 เพื่อรองรับมาตรฐาน PDPA ใหม่
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none">การเข้ารหัสข้อมูล</Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none">PDPA Compliance</Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none">Cybersecurity</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Results Grid */}
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Search className="h-5 w-5" /> ผลการค้นหา (12 รายการ)
                </h2>
                
                {[
                  { title: "นโยบายการรักษาความปลอดภัยข้อมูลฉบับที่ 2.4", score: "98% match", excerpt: "เอกสารนี้ระบุถึงขั้นตอนการจัดการข้อมูลส่วนบุคคลและมาตรฐานการเข้ารหัส..." },
                  { title: "คู่มือการใช้งาน VPN สำหรับพนักงาน", score: "85% match", excerpt: "ขั้นตอนการเข้าถึงระบบภายในองค์กรผ่าน VPN อย่างปลอดภัยเพื่อป้องกันข้อมูล..." },
                  { title: "ระเบียบการใช้งานอุปกรณ์ส่วนตัว (BYOD)", score: "72% match", excerpt: "แนวทางปฏิบัติสำหรับการใช้อุปกรณ์พกพาส่วนตัวในการเข้าถึงระบบเครือข่าย..." },
                ].map((item, idx) => (
                  <Card key={idx} className="hover:shadow-md transition-shadow cursor-pointer border-slate-200">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-blue-600 hover:underline">{item.title}</h3>
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">{item.score}</Badge>
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-2">{item.excerpt}</p>
                      <div className="flex items-center gap-4 pt-2">
                        <span className="text-[10px] text-slate-400">PDF • 1.2 MB</span>
                        <span className="text-[10px] text-slate-400">อัปเดต 2 สัปดาห์ที่แล้ว</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Sidebar Recommendations */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-sm flex items-center gap-2 text-indigo-600">
                    <Lightbulb className="h-4 w-4" /> แนะนำตามความสนใจของคุณ
                  </h3>
                  {[
                    "แนวทางการป้องกัน Phishing",
                    "การตั้งค่า MFA (Multi-Factor)",
                    "พระราชบัญญัติคุ้มครองข้อมูล 2562"
                  ].map((rec, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white border shadow-sm hover:bg-slate-50 cursor-pointer group">
                      <span className="text-xs font-medium">{rec}</span>
                      <ArrowRight className="h-3 w-3 text-slate-300 group-hover:text-indigo-600" />
                    </div>
                  ))}
                </div>

                <Card className="bg-indigo-600 text-white border-none">
                  <CardContent className="p-4 space-y-3 text-center">
                    <MessageCircle className="h-8 w-8 mx-auto opacity-80" />
                    <p className="text-sm font-bold">ไม่พบข้อมูลที่ต้องการ?</p>
                    <p className="text-[10px] opacity-80">ปรึกษาผู้เชี่ยวชาญด้านความปลอดภัยได้ทันที</p>
                    <Button variant="secondary" className="w-full text-xs h-8">
                      แชทกับผู้เชี่ยวชาญ
                    </Button>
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
