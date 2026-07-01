"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  Shield, 
  Users, 
  History, 
  Settings, 
  Lock, 
  UserPlus,
  MoreHorizontal,
  Search,
  BarChart3,
  TrendingUp,
  Clock,
  Eye
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid
} from 'recharts'

export default function AdminPage() {
  const users = [
    { name: "Somchai Jai-Dee", email: "somchai@company.com", role: "Admin", status: "Active" },
    { name: "Wipha Suk-San", email: "wipha@company.com", role: "Manager", status: "Active" },
    { name: "Mana Ad-Thon", email: "mana@company.com", role: "Employee", status: "Inactive" },
    { name: "Kanya Pen-Dee", email: "kanya@company.com", role: "Employee", status: "Active" },
  ]

  const usageData = [
    { name: 'Mon', active: 450, traffic: 1200 },
    { name: 'Tue', active: 520, traffic: 1500 },
    { name: 'Wed', active: 610, traffic: 1800 },
    { name: 'Thu', active: 580, traffic: 1700 },
    { name: 'Fri', active: 490, traffic: 1400 },
    { name: 'Sat', active: 210, traffic: 600 },
    { name: 'Sun', active: 180, traffic: 500 },
  ]

  const topPages = [
    { page: "/knowledge", views: "12,450", time: "2m 45s" },
    { page: "/challenge", views: "8,920", time: "5m 12s" },
    { page: "/innovation", views: "6,100", time: "3m 20s" },
    { page: "/community", views: "5,400", time: "4m 10s" },
  ]

  const logs = [
    { user: "Somchai Jai-Dee", action: "Updated System Settings", time: "5 mins ago", ip: "192.168.1.1" },
    { user: "Wipha Suk-San", action: "Deleted Document DOC-402", time: "1 hour ago", ip: "192.168.1.45" },
    { user: "Mana Ad-Thon", action: "Failed Login Attempt", time: "2 hours ago", ip: "10.0.0.4" },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-transparent">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/40 bg-white/40 px-6 backdrop-blur-xl">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Shield className="h-5 w-5 text-red-600" /> Admin Management
            </h1>
          </header>

          <div className="p-6">
            <Tabs defaultValue="users" className="w-full">
              <TabsList className="bg-white border p-1 rounded-xl h-11 mb-8">
                <TabsTrigger value="users" className="gap-2 rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white"><Users className="h-4 w-4" /> User Management</TabsTrigger>
                <TabsTrigger value="analytics" className="gap-2 rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white"><BarChart3 className="h-4 w-4" /> Usage Analytics</TabsTrigger>
                <TabsTrigger value="audit" className="gap-2 rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white"><History className="h-4 w-4" /> Audit Trail</TabsTrigger>
                <TabsTrigger value="permissions" className="gap-2 rounded-lg data-[state=active]:bg-red-600 data-[state=active]:text-white"><Lock className="h-4 w-4" /> Permissions</TabsTrigger>
              </TabsList>

              {/* 4.6.1 User Management */}
              <TabsContent value="users" className="space-y-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input placeholder="ค้นหาผู้ใช้งาน..." className="pl-9 rounded-xl" />
                  </div>
                  <Button className="gap-2 w-full md:w-auto bg-red-600 hover:bg-red-700 rounded-xl shadow-lg shadow-red-100">
                    <UserPlus className="h-4 w-4" /> เพิ่มผู้ใช้งาน (4.6.1.1)
                  </Button>
                </div>

                <Card className="border-none shadow-sm overflow-hidden">
                  <Table>
                    <TableHeader className="bg-slate-50">
                      <TableRow>
                        <TableHead>ชื่อ-นามสกุล</TableHead>
                        <TableHead>อีเมล</TableHead>
                        <TableHead>สิทธิ์การใช้งาน</TableHead>
                        <TableHead>สถานะ</TableHead>
                        <TableHead className="text-right">จัดการ</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.email} className="bg-white">
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === 'Admin' ? 'default' : 'secondary'} className={user.role === 'Admin' ? 'bg-red-100 text-red-600 border-none' : ''}>{user.role}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`h-2 w-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`} />
                              {user.status}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              </TabsContent>

              {/* 4.6.2 Usage Analytics Dashboard */}
              <TabsContent value="analytics" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <Card className="md:col-span-2 border-none shadow-sm">
                    <CardHeader>
                      <CardTitle>Platform Traffic & Active Users (4.6.2.1 - 4.6.2.2)</CardTitle>
                      <CardDescription>สถิติผู้เข้าใช้งานรายสัปดาห์</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={usageData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                            <Tooltip 
                              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="traffic" fill="#fee2e2" radius={[4, 4, 0, 0]} name="Traffic (Views)" />
                            <Bar dataKey="active" fill="#dc2626" radius={[4, 4, 0, 0]} name="Active Users" />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-slate-900 text-white">
                    <CardHeader>
                      <CardTitle className="text-sm font-bold uppercase tracking-widest opacity-60">Quick Insights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <p className="text-xs opacity-60 uppercase">Daily Active Users (DAU)</p>
                        <div className="flex items-end gap-2">
                          <h3 className="text-3xl font-bold">482</h3>
                          <span className="text-green-400 text-xs flex items-center mb-1"><TrendingUp className="h-3 w-3 mr-1" /> +12%</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs opacity-60 uppercase">Avg. Session Duration</p>
                        <h3 className="text-3xl font-bold">4m 32s</h3>
                      </div>
                      <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold rounded-xl h-11">
                        ดาวน์โหลดรายงานวิเคราะห์พฤติกรรม
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* 4.6.2.3 - 4.6.2.4 Behavioral Analytics */}
                <Card className="border-none shadow-sm overflow-hidden">
                  <CardHeader>
                    <CardTitle>Behavioral Analytics (4.6.2.3 - 4.6.2.4)</CardTitle>
                    <CardDescription>วิเคราะห์หน้าเพจที่ได้รับความนิยมสูงสุดและเวลาที่ใช้เฉลี่ย</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-50">
                        <TableRow className="hover:bg-transparent border-slate-100">
                          <TableHead className="pl-6">หน้าเพจ (Visited Pages)</TableHead>
                          <TableHead className="text-center">ยอดเข้าชม (Views)</TableHead>
                          <TableHead className="text-center">เวลาเฉลี่ย/หน้า (Avg. Time)</TableHead>
                          <TableHead className="text-right pr-6">แนวโน้ม</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {topPages.map((item) => (
                          <TableRow key={item.page} className="border-slate-50 bg-white">
                            <TableCell className="font-bold text-slate-700 pl-6">{item.page}</TableCell>
                            <TableCell className="text-center">{item.views}</TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-2">
                                <Clock className="h-3 w-3 text-slate-400" /> {item.time}
                              </div>
                            </TableCell>
                            <TableCell className="text-right pr-6">
                              <Badge className="bg-green-100 text-green-700 border-none">+5.2%</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* 4.6.1.2 Audit Trail */}
              <TabsContent value="audit" className="space-y-6">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>System Activity Logs (4.6.1.2)</CardTitle>
                    <CardDescription>ประวัติการเข้าใช้งานและแก้ไขข้อมูลย้อนหลัง (Audit Trail)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {logs.map((log, idx) => (
                        <div key={idx} className="flex items-start justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                          <div className="flex gap-4">
                            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                              <History className="h-5 w-5 text-slate-500" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{log.user}</p>
                              <p className="text-xs text-slate-500">{log.action}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-900">{log.time}</p>
                            <p className="text-[10px] text-slate-400">IP: {log.ip}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="permissions">
                <Card className="border-none shadow-sm">
                  <CardHeader>
                    <CardTitle>Role Permissions (4.6.1.1)</CardTitle>
                    <CardDescription>กำหนดสิทธิ์การเข้าถึงเมนูต่างๆ ตามบทบาท</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {['Admin', 'Manager', 'Employee', 'Executive'].map((role) => (
                        <div key={role} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600">
                              <Shield className="h-4 w-4" />
                            </div>
                            <span className="font-bold">{role} Role</span>
                          </div>
                          <Button variant="outline" size="sm" className="rounded-lg">แก้ไขสิทธิ์</Button>
                        </div>
                      ))}
                    </div>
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
