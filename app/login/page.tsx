"use client"

import { useState } from "react"
import { useAuth, Role } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Users, Briefcase, BarChart3, Key } from "lucide-react"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const { login } = useAuth()

  const handleMockLogin = (selectedRole: Role) => {
    login(selectedRole.toLowerCase(), selectedRole)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-4 relative overflow-hidden">
      {/* Decorative blurred blob specifically for login */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-300/30 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <Card className="w-full max-w-md glass-card border-white/50">
        <CardHeader className="text-center space-y-1">
          <div className="mx-auto h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-2xl mb-2">
            K
          </div>
          <CardTitle className="text-2xl font-bold">แพลตฟอร์มการจัดการความรู้และนวัตกรรม</CardTitle>
          <CardDescription>กรุณาเลือกบทบาทเพื่อเข้าสู่ระบบ (Prototype Only)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <p className="text-[10px] font-medium text-blue-700">เชื่อมต่อกับระบบ ERP องค์กรสำเร็จ - ซิงค์ข้อมูลพนักงาน: ใช้งานได้</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2 hover:border-blue-500 hover:bg-blue-50"
              onClick={() => handleMockLogin("Employee")}
            >
              <Users className="h-6 w-6 text-blue-600" />
              <span>พนักงานทั่วไป</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2 hover:border-green-500 hover:bg-green-50"
              onClick={() => handleMockLogin("Manager")}
            >
              <Briefcase className="h-6 w-6 text-green-600" />
              <span>หัวหน้างาน</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2 hover:border-red-500 hover:bg-red-50"
              onClick={() => handleMockLogin("Admin")}
            >
              <Shield className="h-6 w-6 text-red-600" />
              <span>ผู้ดูแลระบบ</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2 hover:border-purple-500 hover:bg-purple-50"
              onClick={() => handleMockLogin("Executive")}
            >
              <BarChart3 className="h-6 w-6 text-purple-600" />
              <span>ผู้บริหาร</span>
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-transparent px-2 text-muted-foreground text-[10px] bg-white/50 backdrop-blur-sm rounded-full">หรือเข้าสู่ระบบด้วยรหัสพนักงาน (SSO)</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">รหัสพนักงาน / อีเมลองค์กร</Label>
              <Input 
                id="username" 
                placeholder="สมชาย.จ@kms.or.th" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-white/50 border-white/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">รหัสผ่าน</Label>
              <Input id="password" type="password" defaultValue="1234" className="bg-white/50 border-white/50" />
            </div>
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700" 
              onClick={() => {
                const roleMap: Record<string, Role> = {
                  admin: "Admin",
                  manager: "Manager",
                  executive: "Executive",
                  employee: "Employee"
                }
                const role = roleMap[username.toLowerCase()] || "Employee"
                login(username || "guest", role)
              }}
            >
              <Key className="h-4 w-4 mr-2" /> เข้าสู่ระบบด้วยรหัสพนักงาน (SSO)
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 text-center text-xs text-slate-400">
          <p>© 2024 ระบบจัดการความรู้และนวัตกรรม สงวนลิขสิทธิ์</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span>สถานะระบบเซิร์ฟเวอร์: ปกติ (Online)</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
