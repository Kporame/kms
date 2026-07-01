"use client"

import { useState, useEffect } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Search,
  Plus,
  Filter,
  FileText,
  Download,
  Star,
  MessageSquare,
  Eye,
  MoreVertical,
  ChevronDown,
  History,
  Upload,
  Link as LinkIcon,
  Tag as TagIcon,
  CheckCircle2,
  Clock,
  Archive,
  Edit,
  Trash2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

export default function KnowledgeTankPage() {
  const [selectedDoc, setSelectedDoc] = useState<any>(null)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search)
      const q = urlParams.get("search")
      if (q) setSearchQuery(q)
    }
  }, [])

  const documents = [
    {
      id: "DOC-001",
      title: "คู่มือความปลอดภัยไซเบอร์ 2024",
      category: "Technical",
      tags: ["Security", "IT"],
      status: "Published",
      author: "สมชาย ใจดี",
      date: "12 พ.ค. 2567",
      rating: 4.8,
      views: 1240,
      downloads: 450,
      metadata: { size: "2.4 MB", type: "PDF", version: "1.2" }
    },
    {
      id: "DOC-002",
      title: "เทคนิคการใช้งาน AI ในการวิเคราะห์ข้อมูล",
      category: "Innovation",
      tags: ["AI", "Data"],
      status: "Review",
      author: "วิภา สุขสันต์",
      date: "14 พ.ค. 2567",
      rating: 4.5,
      views: 850,
      downloads: 120,
      metadata: { size: "5.1 MB", type: "PDF", version: "1.0" }
    },
    {
      id: "DOC-003",
      title: "แผนงานกิจกรรมประจำปีแผนก HR",
      category: "Human Resources",
      tags: ["HR", "Event"],
      status: "Draft",
      author: "มานะ อดทน",
      date: "15 พ.ค. 2567",
      rating: 0,
      views: 12,
      downloads: 0,
      metadata: { size: "1.2 MB", type: "DOCX", version: "0.5" }
    },
    {
      id: "DOC-004",
      title: "มาตรฐานการปฏิบัติงาน (SOP) คลังสินค้า",
      category: "Operations",
      tags: ["SOP", "Logistics", "Operations"],
      status: "Published",
      author: "สมคิด มุ่งมั่น",
      date: "16 พ.ค. 2567",
      rating: 4.2,
      views: 310,
      downloads: 85,
      metadata: { size: "3.5 MB", type: "PDF", version: "2.1" }
    },
    {
      id: "DOC-005",
      title: "บทวิเคราะห์พฤติกรรมลูกค้า Q2/2024",
      category: "Sales",
      tags: ["Marketing", "Sales", "Report"],
      status: "Published",
      author: "สุดา ยอดเยี่ยม",
      date: "17 พ.ค. 2567",
      rating: 4.9,
      views: 2150,
      downloads: 890,
      metadata: { size: "8.2 MB", type: "XLSX", version: "1.0" }
    },
  ]

  const filteredDocs = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploadOpen(false)
    toast.success("อัปโหลดองค์ความรู้สำเร็จ", {
      description: "เอกสารของคุณอยู่ในสถานะรอการตรวจสอบ (Review)",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Published": return <CheckCircle2 className="h-3 w-3 text-green-500" />
      case "Review": return <Clock className="h-3 w-3 text-orange-500" />
      case "Draft": return <Edit className="h-3 w-3 text-slate-400" />
      case "Archived": return <Archive className="h-3 w-3 text-red-400" />
      default: return null
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2 text-blue-600">
              <FileText className="h-5 w-5" /> Knowledge Tank
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 rounded-xl shadow-lg shadow-blue-100">
                    <Upload className="h-4 w-4" /> อัปโหลดความรู้
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Upload New Knowledge</DialogTitle>
                    <DialogDescription>เพิ่มองค์ความรู้ใหม่เข้าสู่ระบบ เพื่อร่วมแชร์ให้เพื่อนร่วมงาน</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleUpload} className="space-y-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">ชื่อหัวข้อองค์ความรู้</Label>
                      <Input id="title" placeholder="เช่น คู่มือการใช้งาน AI..." required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>หมวดหมู่</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="เลือกหมวดหมู่" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="technical">Technical</SelectItem>
                            <SelectItem value="hr">Human Resources</SelectItem>
                            <SelectItem value="innovation">Innovation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label>สถานะเริ่มต้น</Label>
                        <Select defaultValue="draft">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="review">Review</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>คำสำคัญ (Tags)</Label>
                      <Input placeholder="คั่นด้วยเครื่องหมายจุลภาค เช่น AI, IT, Security" />
                    </div>
                    <div className="grid gap-2">
                      <Label>รายละเอียดโดยย่อ</Label>
                      <Textarea placeholder="ระบุรายละเอียดสั้นๆ ของเอกสารนี้..." />
                    </div>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center space-y-2 hover:border-blue-400 transition-colors cursor-pointer group">
                      <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600 group-hover:scale-110 transition-transform">
                        <Upload className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-bold">คลิกหรือลากไฟล์เพื่ออัปโหลด</p>
                      <p className="text-xs text-slate-400">รองรับ PDF, DOCX, XLSX (สูงสุด 20MB)</p>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsUploadOpen(false)}>ยกเลิก</Button>
                      <Button type="submit" className="bg-blue-600">บันทึกและส่งตรวจสอบ</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </header>

          <div className="p-6 space-y-6">
            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="ค้นหาความรู้ในคลัง..."
                  className="pl-10 h-10 border-none bg-slate-50 rounded-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Select defaultValue="newest">
                  <SelectTrigger className="w-[160px] h-10 rounded-xl">
                    <SelectValue placeholder="เรียงลำดับ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">ล่าสุด</SelectItem>
                    <SelectItem value="popular">ยอดนิยม</SelectItem>
                    <SelectItem value="trending">Trending</SelectItem>
                    <SelectItem value="rating">คะแนนสูงสุด</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="h-10 rounded-xl gap-2">
                  <Filter className="h-4 w-4" /> ตัวกรอง
                </Button>
              </div>
            </div>

            {/* Lifecycle Tabs */}
            <Tabs defaultValue="published" className="w-full">
              <TabsList className="bg-white border p-1 rounded-xl h-11">
                <TabsTrigger value="published" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Published</TabsTrigger>
                <TabsTrigger value="review" className="rounded-lg data-[state=active]:bg-orange-500 data-[state=active]:text-white">Reviewing</TabsTrigger>
                <TabsTrigger value="draft" className="rounded-lg data-[state=active]:bg-slate-600 text-black data-[state=active]:text-white">Drafts</TabsTrigger>
                <TabsTrigger value="archived" className="rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white">Archived</TabsTrigger>
              </TabsList>

              <TabsContent value="published" className="mt-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredDocs.filter(d => d.status === 'Published').map((doc) => (
                    <Card key={doc.id} className="group hover:border-blue-200 transition-all shadow-sm overflow-hidden border-slate-100">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <Badge variant="outline" className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                            {getStatusIcon(doc.status)} {doc.status}
                          </Badge>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-slate-400">
                            <Star className="h-4 w-4 hover:text-orange-400 transition-colors" />
                          </Button>
                        </div>
                        <CardTitle className="text-md font-bold group-hover:text-blue-600 transition-colors pt-2 leading-snug">
                          {doc.title}
                        </CardTitle>
                        <CardDescription className="text-[10px] flex items-center gap-2 pt-1">
                          โดย {doc.author} • {doc.date}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {doc.tags.map(tag => (
                            <Badge key={tag} className="bg-slate-50 text-slate-500 hover:bg-slate-100 border-none text-[9px] px-2 py-0.5">#{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {doc.views}</span>
                            <span className="flex items-center gap-1"><Download className="h-3.5 w-3.5" /> {doc.downloads}</span>
                            <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-orange-400" /> {doc.rating}</span>
                          </div>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 text-[10px] gap-1.5 text-blue-600">
                                รายละเอียด <ChevronDown className="h-3 w-3" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[800px]">
                              <DialogHeader>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge className="bg-green-100 text-green-600 border-none">Published</Badge>
                                  <span className="text-xs text-slate-400">Version {doc.metadata.version}</span>
                                </div>
                                <DialogTitle className="text-2xl font-bold">{doc.title}</DialogTitle>
                                <DialogDescription>
                                  เผยแพร่เมื่อ {doc.date} โดย {doc.author}
                                </DialogDescription>
                              </DialogHeader>

                              <div className="grid md:grid-cols-3 gap-6 py-4">
                                <div className="md:col-span-2 space-y-6">
                                  {/* Document Preview Mock */}
                                  <div className="aspect-[4/3] bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-200">
                                    <div className="text-center space-y-3">
                                      <FileText className="h-16 w-16 text-slate-300 mx-auto" />
                                      <p className="text-sm text-slate-400">Document Preview ไม่พร้อมแสดงผล</p>
                                      <Button variant="outline" size="sm" className="gap-2">
                                        <Eye className="h-4 w-4" /> ดูแบบเต็มหน้าจอ
                                      </Button>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <h4 className="font-bold text-sm">ความคิดเห็น (5)</h4>
                                    <div className="space-y-4">
                                      <div className="flex gap-3">
                                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">SJ</div>
                                        <div className="flex-1 bg-slate-50 rounded-2xl p-3 text-xs">
                                          เนื้อหามีประโยชน์มากครับ โดยเฉพาะบทที่ 3 เรื่องการตั้งค่า Firewall
                                        </div>
                                      </div>
                                    </div>
                                    <Input placeholder="เขียนความคิดเห็นของคุณ..." className="text-xs rounded-xl" />
                                  </div>
                                </div>

                                <div className="space-y-6">
                                  <div className="space-y-2">
                                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Metadata</h4>
                                    <div className="space-y-2 text-xs">
                                      <div className="flex justify-between border-b pb-2">
                                        <span className="text-slate-500">File Type</span>
                                        <span className="font-bold">{doc.metadata.type}</span>
                                      </div>
                                      <div className="flex justify-between border-b pb-2">
                                        <span className="text-slate-500">File Size</span>
                                        <span className="font-bold">{doc.metadata.size}</span>
                                      </div>
                                      <div className="flex justify-between border-b pb-2">
                                        <span className="text-slate-500">Downloads</span>
                                        <span className="font-bold">{doc.downloads}</span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2 rounded-xl">
                                      <Download className="h-4 w-4" /> ดาวน์โหลดเอกสาร
                                    </Button>
                                    <Button variant="outline" className="w-full gap-2 rounded-xl">
                                      <Star className="h-4 w-4 text-orange-400" /> ให้คะแนนความรู้
                                    </Button>
                                  </div>

                                  <div className="space-y-3 pt-4">
                                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Related Knowledge</h4>
                                    <div className="space-y-3">
                                      {[1, 2].map(i => (
                                        <div key={i} className="group/item cursor-pointer">
                                          <p className="text-xs font-bold group-hover/item:text-blue-600 transition-colors line-clamp-1">ความรู้ที่เกี่ยวข้องรายการที่ {i}</p>
                                          <p className="text-[10px] text-slate-400">Technical • 120 views</p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="review" className="mt-6">
                <Card className="border-none shadow-sm bg-orange-50/50 border-orange-100">
                  <CardContent className="p-12 text-center space-y-4">
                    <Clock className="h-12 w-12 text-orange-500 mx-auto" />
                    <h3 className="text-lg font-bold">รอการตรวจสอบ</h3>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto">ขณะนี้มีเอกสาร 1 รายการกำลังรอให้ Manager ตรวจสอบความถูกต้องก่อนเผยแพร่</p>
                    <Button variant="outline" className="border-orange-200 text-orange-600">ตรวจสอบสถานะทั้งหมด</Button>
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
