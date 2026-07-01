"use client"

import { useState } from "react"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Trophy, 
  Timer, 
  Star, 
  Target, 
  ChevronRight, 
  Medal,
  Play,
  BarChart3,
  UserCheck,
  Zap,
  Plus,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { 
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer 
} from 'recharts'

export default function ChallengePage() {
  const gapData = [
    { subject: 'Technical', actual: 80, target: 90 },
    { subject: 'Innovation', actual: 65, target: 85 },
    { subject: 'Soft Skills', actual: 95, target: 80 },
    { subject: 'Management', actual: 70, target: 75 },
    { subject: 'Cybersecurity', actual: 40, target: 90 },
  ]
  const [activeQuiz, setActiveQuiz] = useState<any>(null)
  const [currentStep, setCurrentStep] = useState(0) // 0: Start, 1: Quiz, 2: Result

  const challenges = [
    { title: "IT Security Basics", questions: 15, duration: "10 min", points: 150, difficulty: "Easy", color: "bg-blue-50" },
    { title: "Company Culture 101", questions: 10, duration: "5 min", points: 100, difficulty: "Medium", color: "bg-green-50" },
    { title: "Advanced CRM Management", questions: 25, duration: "20 min", points: 500, difficulty: "Hard", color: "bg-purple-50" },
  ]

  const leaderboard = [
    { name: "Somchai J.", points: 2450, rank: 1, avatar: "SJ" },
    { name: "Wipha S.", points: 2100, rank: 2, avatar: "WS" },
    { name: "Mana A.", points: 1950, rank: 3, avatar: "MA" },
    { name: "Kanya P.", points: 1800, rank: 4, avatar: "KP" },
    { name: "Wichai R.", points: 1750, rank: 5, avatar: "WR" },
  ]

  const handleStartQuiz = (quiz: any) => {
    setActiveQuiz(quiz)
    setCurrentStep(1)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-orange-500" /> Knowledge Challenge
            </h1>
          </header>

          <div className="p-6 space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Main Challenges */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl">Daily Challenge</CardTitle>
                    <CardDescription className="text-orange-100">ทดสอบความรู้ประจำวัน เพื่อรับคะแนนพิเศษ x2</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Timer className="h-4 w-4" /> 10 นาที
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4" /> 200 คะแนน
                      </div>
                    </div>
                    <Button className="bg-white text-orange-600 hover:bg-orange-50 font-bold gap-2">
                      <Play className="h-4 w-4" /> เริ่มทดสอบเลย
                    </Button>
                  </CardContent>
                </Card>

                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">หมวดหมู่แบบทดสอบ</h2>
                    <Button variant="ghost" className="text-blue-600 text-xs gap-2">
                       <Plus className="h-3 w-3" /> จัดการคลังข้อสอบ (Admin)
                    </Button>
                  </div>
                  {challenges.map((c, idx) => (
                    <Card key={idx} className="hover:border-blue-500 transition-colors cursor-pointer group" onClick={() => handleStartQuiz(c)}>
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-lg ${c.color} flex items-center justify-center text-blue-600 font-bold`}>
                            {idx + 1}
                          </div>
                          <div>
                            <h3 className="font-semibold">{c.title}</h3>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                              <span>{c.questions} คำถาม</span>
                              <span>•</span>
                              <span>{c.duration}</span>
                              <span>•</span>
                              <Badge variant="outline" className="text-[10px] py-0">{c.difficulty}</Badge>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform">
                          <ChevronRight className="h-5 w-5" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* 4.4.5.2 Individual Progress & 4.4.5.4 Benchmarking */}
                <div className="grid gap-6 md:grid-cols-2 mt-6">
                  {/* ... (Previous code remains, but I'll make sure it's inside) */}
                  <Card className="border-none shadow-sm bg-blue-50/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <UserCheck className="h-4 w-4 text-blue-600" /> My Quiz Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">ทดสอบแล้ว</span>
                        <span className="font-bold">15/20 ชุด</span>
                      </div>
                      <Progress value={75} className="h-2 bg-slate-200" />
                      <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
                        <div className="text-[10px]">
                          <p className="text-slate-400">คะแนนเฉลี่ย</p>
                          <p className="font-bold text-lg">82%</p>
                        </div>
                        <div className="h-8 w-[1px] bg-slate-100" />
                        <div className="text-[10px]">
                          <p className="text-slate-400">ระดับความแม่นยำ</p>
                          <p className="font-bold text-lg text-green-600">สูงมาก</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-orange-50/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <Zap className="h-4 w-4 text-orange-600" /> Benchmarking (Ranking)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="text-xs">
                          <p className="text-slate-500">เมื่อเทียบกับค่าเฉลี่ยองค์กร</p>
                          <p className="text-sm font-bold text-orange-700 mt-1">คุณทำได้ดีกว่า 85% ของพนักงาน</p>
                        </div>
                        <div className="h-12 w-12 rounded-full border-4 border-orange-500 border-t-transparent flex items-center justify-center font-bold text-xs">
                          Top 15
                        </div>
                      </div>
                      <Button variant="link" className="w-full text-orange-600 text-xs p-0 h-auto">ดูรายละเอียดการเปรียบเทียบ</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Leaderboard & Gap Analysis */}
              <div className="space-y-6">
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Medal className="h-5 w-5 text-yellow-500" /> Leaderboard
                    </CardTitle>
                    <CardDescription>อันดับผู้ทำคะแนนสูงสุดของสัปดาห์นี้</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {leaderboard.map((user) => (
                      <div key={user.rank} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <span className={`w-5 text-sm font-bold ${user.rank <= 3 ? 'text-orange-500' : 'text-slate-400'}`}>{user.rank}</span>
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{user.avatar}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{user.name}</span>
                        </div>
                        <span className="text-sm font-bold text-blue-600">{user.points.toLocaleString()}</span>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4">ดูอันดับทั้งหมด</Button>
                  </CardContent>
                </Card>

                {/* 4.4.5.5 Knowledge Gap Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-blue-600" /> Knowledge Gap Analysis
                    </CardTitle>
                    <CardDescription className="text-[10px]">เปรียบเทียบความรู้จริง vs เป้าหมาย (รายแผนก)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={gapData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" fontSize={10} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={8} />
                          <Radar
                            name="Actual"
                            dataKey="actual"
                            stroke="#2563eb"
                            fill="#2563eb"
                            fillOpacity={0.6}
                          />
                          <Radar
                            name="Target"
                            dataKey="target"
                            stroke="#cbd5e1"
                            fill="#cbd5e1"
                            fillOpacity={0.2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* 4.4.5.1 - 4.4.5.4 Quiz Interactive Mock */}
          <Dialog open={!!activeQuiz} onOpenChange={(open) => !open && setActiveQuiz(null)}>
            <DialogContent className="sm:max-w-xl p-0 overflow-hidden border-none shadow-2xl">
              {currentStep === 1 && (
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <Badge className="bg-blue-100 text-blue-700 border-none">{activeQuiz?.title}</Badge>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <Timer className="h-4 w-4" /> 09:45
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>คำถามที่ 1/15</span>
                      <span className="text-blue-600">สุ่มคำถามจากคลังความรู้ (4.4.5.2)</span>
                    </div>
                    <Progress value={7} className="h-2" />
                  </div>
                  <div className="py-4">
                    <h3 className="text-xl font-bold leading-tight">ขั้นตอนใดสำคัญที่สุดในการป้องกันการโจมตีแบบ Phishing ตามนโยบายไอทีขององค์กร?</h3>
                  </div>
                  <div className="grid gap-3">
                    {[
                      "เปลี่ยนรหัสผ่านทุกเดือน",
                      "ตรวจสอบ URL และผู้ส่งอีเมลอย่างละเอียด",
                      "ติดตั้งโปรแกรมสแกนไวรัสตัวล่าสุด",
                      "ปิดคอมพิวเตอร์เมื่อไม่ใช้งาน"
                    ].map((opt, i) => (
                      <Button 
                        key={i} 
                        variant="outline" 
                        className="h-auto py-4 px-6 justify-start text-left font-medium rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all"
                        onClick={() => setCurrentStep(2)}
                      >
                        <div className="h-6 w-6 rounded-full border-2 border-slate-200 mr-3 flex items-center justify-center text-[10px]">
                          {String.fromCharCode(65 + i)}
                        </div>
                        {opt}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="p-10 text-center space-y-6 bg-gradient-to-b from-blue-50 to-white">
                  <div className="h-20 w-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-lg shadow-green-100">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold">ถูกต้อง! (4.4.5.3)</h2>
                    <p className="text-slate-500 text-sm">การตรวจสอบ URL เป็นวิธีที่ได้ผลที่สุดในการระบุอีเมลปลอม</p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Benchmark Analytics</p>
                      <p className="text-sm font-bold text-slate-700">พนักงานอีก 82% ตอบถูกในข้อนี้</p>
                    </div>
                    <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">
                       82%
                    </div>
                  </div>
                  <div className="py-2">
                    <p className="text-xs font-bold text-orange-600 flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-orange-600" /> +10 แต้มสะสมแล้ว (4.4.5.4)
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setActiveQuiz(null)}>หยุดการทดสอบ</Button>
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl" onClick={() => setCurrentStep(1)}>ข้อถัดไป</Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </SidebarProvider>
  )
}
