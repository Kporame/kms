"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Share2, 
  Search, 
  Filter, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function KnowledgeGraphPage() {
  const router = useRouter()
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  
  const handleNodeClick = (dept: string) => {
    router.push(`/knowledge?search=${encodeURIComponent(dept)}`)
  }

  const nodeDetails = {
    'Enterprise': {
      title: 'กลยุทธ์องค์ความรู้หลัก (Enterprise KM)',
      description: 'องค์ความรู้หลักที่เชื่อมโยงทุกแผนกในองค์กร',
      connections: 12,
      docs: 450
    },
    'Technical': {
      title: 'แผนกเทคโนโลยี (IT)',
      description: 'ศูนย์รวมคู่มือระบบ, โค้ดโปรเจกต์ และนโยบายความปลอดภัยไซเบอร์',
      connections: 5,
      docs: 120
    },
    'HR': {
      title: 'ทรัพยากรบุคคล (HR)',
      description: 'คู่มือพนักงาน, สวัสดิการ และแผนการประเมินผลประจำปี',
      connections: 3,
      docs: 85
    },
    'Innovation': {
      title: 'วิจัยและพัฒนา (R&D)',
      description: 'รวมไอเดียนวัตกรรมใหม่ๆ และแผนทดสอบผลิตภัณฑ์ Prototype',
      connections: 8,
      docs: 210
    },
    'Operations': {
      title: 'ฝ่ายปฏิบัติการ (Operations)',
      description: 'ขั้นตอนมาตรฐานการทำงาน (SOP) และการจัดการคลังสินค้า',
      connections: 4,
      docs: 150
    },
    'Sales': {
      title: 'ฝ่ายการตลาด (Sales)',
      description: 'ข้อมูลแคมเปญการตลาด, สถิติลูกค้า และแผนการขาย',
      connections: 6,
      docs: 95
    }
  }

  const currentInfo = hoveredNode ? nodeDetails[hoveredNode as keyof typeof nodeDetails] : nodeDetails['Enterprise']

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto flex flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Share2 className="h-5 w-5 text-indigo-600" /> แผนผังความรู้องค์กร (Knowledge Graph)
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                <Input placeholder="ค้นหาโหนดความรู้..." className="pl-9 h-9" />
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" /> ตัวกรอง
              </Button>
            </div>
          </header>

          <div className="flex-1 relative bg-slate-900 overflow-hidden">
            {/* Mock Graph Visualization using SVG */}
            <svg className="w-full h-full opacity-60" viewBox="0 0 1000 800">
              {/* Background Network (Low Opacity Web) */}
              <g stroke="#334155" strokeWidth="0.5" strokeDasharray="2" opacity="0.4">
                <line x1="200" y1="200" x2="800" y2="600" />
                <line x1="200" y1="600" x2="800" y2="200" />
                <line x1="500" y1="100" x2="500" y2="700" />
                <line x1="100" y1="400" x2="900" y2="400" />
                <line x1="300" y1="150" x2="700" y2="650" />
                <line x1="700" y1="150" x2="300" y2="650" />
                <line x1="850" y1="400" x2="700" y2="650" />
                <line x1="150" y1="400" x2="300" y2="150" />
              </g>

              {/* Main Core Connections */}
              <g stroke="#6366f1" strokeWidth="2">
                <line x1="500" y1="400" x2="300" y2="250" />
                <line x1="500" y1="400" x2="700" y2="250" />
                <line x1="500" y1="400" x2="500" y2="600" />
                <line x1="500" y1="400" x2="250" y2="500" />
                <line x1="500" y1="400" x2="750" y2="500" />
              </g>

              {/* Secondary Branch Connections */}
              <g stroke="#818cf8" strokeWidth="1" strokeDasharray="4">
                <line x1="300" y1="250" x2="150" y2="150" />
                <line x1="300" y1="250" x2="250" y2="100" />
                <line x1="300" y1="250" x2="400" y2="120" />
                <line x1="700" y1="250" x2="850" y2="150" />
                <line x1="700" y1="250" x2="750" y2="100" />
                <line x1="700" y1="250" x2="600" y2="120" />
                
                <line x1="500" y1="600" x2="400" y2="700" />
                <line x1="500" y1="600" x2="600" y2="700" />
                <line x1="500" y1="600" x2="500" y2="750" />

                <line x1="250" y1="500" x2="150" y2="600" />
                <line x1="250" y1="500" x2="100" y2="450" />
                <line x1="750" y1="500" x2="850" y2="600" />
                <line x1="750" y1="500" x2="900" y2="450" />
              </g>

              {/* Cross-Department Connections (Innovation) */}
              <g stroke="#10b981" strokeWidth="1.5" strokeDasharray="6">
                <line x1="300" y1="250" x2="700" y2="250" />
                <line x1="400" y1="120" x2="600" y2="120" />
                <line x1="250" y1="500" x2="500" y2="600" />
                <line x1="750" y1="500" x2="500" y2="600" />
                <line x1="150" y1="150" x2="100" y2="450" />
                <line x1="850" y1="150" x2="900" y2="450" />
              </g>
              
              {/* Central Node */}
              <g 
                onMouseEnter={() => setHoveredNode('Enterprise')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer"
              >
                <circle cx="500" cy="400" r="45" fill="#4f46e5" className="animate-pulse shadow-[0_0_30px_rgba(79,70,229,0.5)]" />
                <text x="500" y="465" textAnchor="middle" fill="white" className="text-[14px] font-bold pointer-events-none">องค์ความรู้หลัก</text>
              </g>
              
              {/* Primary Department Nodes */}
              <g 
                onClick={() => handleNodeClick('Technical')} 
                onMouseEnter={() => setHoveredNode('Technical')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <circle cx="300" cy="250" r="30" fill="#6366f1" />
                <text x="300" y="300" textAnchor="middle" fill="#cbd5e1" className="text-xs font-bold pointer-events-none">เทคโนโลยี (IT)</text>
              </g>
              
              <g 
                onClick={() => handleNodeClick('HR')} 
                onMouseEnter={() => setHoveredNode('HR')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <circle cx="700" cy="250" r="30" fill="#6366f1" />
                <text x="700" y="300" textAnchor="middle" fill="#cbd5e1" className="text-xs font-bold pointer-events-none">ทรัพยากรบุคคล (HR)</text>
              </g>
              
              <g 
                onClick={() => handleNodeClick('Innovation')} 
                onMouseEnter={() => setHoveredNode('Innovation')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <circle cx="500" cy="600" r="30" fill="#6366f1" />
                <text x="500" y="650" textAnchor="middle" fill="#cbd5e1" className="text-xs font-bold pointer-events-none">วิจัยและพัฒนา</text>
              </g>

              <g 
                onClick={() => handleNodeClick('Operations')} 
                onMouseEnter={() => setHoveredNode('Operations')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <circle cx="250" cy="500" r="25" fill="#6366f1" />
                <text x="250" y="545" textAnchor="middle" fill="#cbd5e1" className="text-[10px] font-bold pointer-events-none">ปฏิบัติการ</text>
              </g>

              <g 
                onClick={() => handleNodeClick('Sales')} 
                onMouseEnter={() => setHoveredNode('Sales')}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <circle cx="750" cy="500" r="25" fill="#6366f1" />
                <text x="750" y="545" textAnchor="middle" fill="#cbd5e1" className="text-[10px] font-bold pointer-events-none">การตลาด</text>
              </g>

              {/* Secondary Sub-Nodes (Green for Innovations, Blue for Knowledge) */}
              <circle cx="150" cy="150" r="15" fill="#10b981" />
              <circle cx="250" cy="100" r="18" fill="#818cf8" />
              <circle cx="400" cy="120" r="15" fill="#10b981" />
              <text x="400" y="100" textAnchor="middle" fill="#cbd5e1" className="text-[9px]">โปรเจกต์ AI</text>

              <circle cx="850" cy="150" r="18" fill="#818cf8" />
              <circle cx="750" cy="100" r="15" fill="#818cf8" />
              <circle cx="600" cy="120" r="15" fill="#10b981" />
              <text x="600" y="100" textAnchor="middle" fill="#cbd5e1" className="text-[9px]">กระบวนการใหม่</text>

              <circle cx="400" cy="700" r="18" fill="#818cf8" />
              <circle cx="600" cy="700" r="15" fill="#10b981" />
              <circle cx="500" cy="750" r="15" fill="#818cf8" />

              <circle cx="150" cy="600" r="15" fill="#10b981" />
              <circle cx="100" cy="450" r="15" fill="#818cf8" />

              <circle cx="850" cy="600" r="15" fill="#818cf8" />
              <circle cx="900" cy="450" r="15" fill="#10b981" />
            </svg>

            {/* Overlay Controls */}
            <div className="absolute bottom-6 left-6 flex flex-col gap-2">
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full shadow-lg">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Info Panel */}
            <Card className="absolute top-6 right-6 w-80 bg-white/90 backdrop-blur-sm dark:bg-slate-900/90 shadow-2xl border-none">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg">รายละเอียดข้อมูล</h3>
                  {hoveredNode ? (
                    <Badge className="bg-indigo-600 animate-in fade-in zoom-in duration-300">โฟกัสข้อมูล</Badge>
                  ) : (
                    <Badge className="bg-slate-600">ภาพรวม</Badge>
                  )}
                </div>
                <div className="space-y-2 min-h-[60px]">
                  <p className="text-sm font-semibold text-indigo-400">{currentInfo.title}</p>
                  <p className="text-xs text-slate-400">{currentInfo.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-center transition-all duration-300">
                    <span className="block font-bold text-indigo-500 text-lg">{currentInfo.connections}</span>
                    จุดเชื่อมโยง
                  </div>
                  <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded text-center transition-all duration-300">
                    <span className="block font-bold text-emerald-500 text-lg">{currentInfo.docs}</span>
                    เอกสารประกอบ
                  </div>
                </div>
                <Button className="w-full text-xs h-8 gap-2" variant={hoveredNode ? "default" : "secondary"}>
                  <Info className="h-3 w-3" /> ดูความเชื่อมโยงเชิงลึก
                </Button>
              </CardContent>
            </Card>

            {/* Legend */}
            <div className="absolute bottom-6 right-6 flex items-center gap-4 bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm text-[10px] text-white">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> คลังความรู้
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" /> นวัตกรรม
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-400" /> แบบร่าง
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
