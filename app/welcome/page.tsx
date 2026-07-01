"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  MessageSquare,
  BookOpen,
  Share2,
  ArrowRight,
  Globe2,
  Database,
  Users
} from "lucide-react"

export default function WelcomePage() {
  return (
    <div className="min-h-screen font-sans overflow-hidden bg-transparent">
      {/* Navigation */}
      <nav className="glass-nav flex items-center justify-between px-6 py-4 lg:px-12 relative z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Globe2 className="h-5 w-5" />
          </div>
          <span className="hidden sm:inline-block text-blue-950">KMS PORTAL</span>
        </div>

        {/* <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#home" className="hover:text-blue-600 transition-colors">หน้าหลัก</Link>
          <Link href="#features" className="hover:text-blue-600 transition-colors">ฟีเจอร์</Link>
          <Link href="#how-it-works" className="hover:text-blue-600 transition-colors">วิธีการทำงาน</Link>
          <Link href="#about" className="hover:text-blue-600 transition-colors">เกี่ยวกับเรา</Link>
          <Link href="#blog" className="hover:text-blue-600 transition-colors">บล็อก</Link>
        </div> */}

        <div className="flex items-center gap-4 text-sm font-medium">
          {/* <Button asChild variant="outline" className="rounded-full border-blue-200 text-blue-700 bg-white/50 hover:bg-white hover:text-blue-800 px-6 shadow-sm">
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button> */}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-20 pb-48 lg:pt-32 lg:pb-64 container mx-auto px-6 md:px-12">
        {/* Decorative Blurred Background specifically for hero (Theme 2) */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-200/50 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/4 translate-y-1/4" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Column (Layout 1) */}
          <div className="max-w-2xl space-y-6 z-10 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm shadow-sm">
              <Database className="h-3 w-3" /> Enterprise Platform
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              ขับเคลื่อนองค์กรด้วย <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">ความรู้และนวัตกรรม</span>
            </h1>

            <p className="text-slate-600 text-lg md:text-xl max-w-xl pb-4 leading-relaxed">
              แพลตฟอร์มศูนย์รวมความรู้ (Knowledge Management) และการจัดการนวัตกรรมที่ออกแบบมาเพื่อพนักงานทุกคนในองค์กร ค้นหา แบ่งปัน และเติบโตไปพร้อมกัน
            </p>

            <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-bold shadow-xl shadow-blue-600/30 transition-transform hover:-translate-y-1">
              <Link href="/login">เข้าสู่ระบบ (Login) <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>

          {/* Right Illustration Column (Layout 1 but Theme 2 Glass style) */}
          <div className="relative h-[400px] lg:h-[500px] hidden lg:block z-0">
            {/* Abstract Isometric-like representation using Glassmorphism cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">

              {/* Base Platform */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full h-40 bg-white/40 backdrop-blur-md rounded-[3rem] border border-white/60 shadow-[0_30px_60px_-15px_rgba(37,99,235,0.1)] transform rotate-x-60 -rotate-z-45 skew-x-12 scale-y-75"></div>

              {/* Tower 1 */}
              <div className="absolute bottom-24 right-10 w-24 h-64 bg-gradient-to-b from-white/80 to-white/30 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl transform rotate-x-60 -rotate-z-45 skew-x-12 scale-y-75 animate-[float_6s_ease-in-out_infinite]"></div>

              {/* Tower 2 */}
              <div className="absolute bottom-16 right-32 w-24 h-40 bg-gradient-to-b from-blue-100/80 to-white/30 backdrop-blur-xl border border-white/60 rounded-xl shadow-xl transform rotate-x-60 -rotate-z-45 skew-x-12 scale-y-75 animate-[float_7s_ease-in-out_infinite_reverse]"></div>

              {/* Floating Data Chart Card (Theme 2) */}
              <div className="absolute top-10 left-10 w-64 h-40 glass-card p-4 animate-[float_8s_ease-in-out_infinite]">
                <div className="w-full flex justify-between items-center mb-4">
                  <span className="font-bold text-slate-800 text-sm">ROI Progress</span>
                  <div className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold">32.4%</div>
                </div>
                <div className="flex items-end gap-2 h-16 border-b border-slate-100 pb-2">
                  <div className="w-8 bg-blue-200 rounded-t-sm h-[40%]"></div>
                  <div className="w-8 bg-blue-400 rounded-t-sm h-[70%]"></div>
                  <div className="w-8 bg-blue-600 rounded-t-sm h-[100%] shadow-[0_0_10px_rgba(37,99,235,0.3)]"></div>
                </div>
              </div>

              {/* Floating Profile (Theme 2) */}
              <div className="absolute bottom-32 left-0 glass-card p-3 flex items-center gap-3 animate-[float_6.5s_ease-in-out_infinite_reverse]">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Knowledge Sharing</p>
                  <p className="text-[10px] text-slate-500">Active Community</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Features Cards (Layout 1, Theme 2 style) */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 -mt-32 lg:-mt-40 mb-20">
        <div className="grid md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center">
            <div className="h-24 w-24 mb-6 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-50 rounded-2xl rotate-3 blur-[2px]"></div>
              <div className="absolute inset-0 bg-white rounded-2xl -rotate-3 border border-slate-100 shadow-sm"></div>
              <BookOpen className="h-10 w-10 text-blue-600 relative z-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">คลังความรู้ (KM)</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              เข้าถึงคู่มือ บทความ และแนวปฏิบัติที่ดีที่สุดขององค์กรได้ง่ายๆ พร้อมระบบค้นหาอัจฉริยะ
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center lg:translate-y-6">
            <div className="h-24 w-24 mb-6 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-teal-50 rounded-2xl rotate-3 blur-[2px]"></div>
              <div className="absolute inset-0 bg-white rounded-2xl -rotate-3 border border-slate-100 shadow-sm"></div>
              <MessageSquare className="h-10 w-10 text-teal-600 relative z-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">ลานนวัตกรรม</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              เสนอไอเดียใหม่ๆ และติดตามสถานะการนำไปใช้จริง เพื่อพัฒนากระบวนการทำงานให้ดียิ่งขึ้น
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center">
            <div className="h-24 w-24 mb-6 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-purple-50 rounded-2xl rotate-3 blur-[2px]"></div>
              <div className="absolute inset-0 bg-white rounded-2xl -rotate-3 border border-slate-100 shadow-sm"></div>
              <Users className="h-10 w-10 text-purple-600 relative z-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">กิจกรรมและแบบทดสอบ</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              เข้าร่วมกิจกรรมขององค์กร ทำแบบทดสอบเพื่อวัดความรู้ และรับคะแนนสะสม แลกของรางวัล
            </p>
          </div>

        </div>
      </div>

      {/* Partner Logos (Layout 1) */}
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="font-bold text-2xl tracking-tighter text-slate-700 flex items-center gap-2"><div className="w-5 h-5 bg-blue-600 rounded-sm"></div> OXFAM</div>
          <div className="font-serif text-2xl tracking-widest text-slate-700">OAK</div>
          <div className="font-bold text-xl flex items-center gap-2 text-slate-700"><div className="grid grid-cols-2 gap-0.5"><div className="w-3 h-3 bg-blue-500"></div><div className="w-3 h-3 bg-blue-500"></div><div className="w-3 h-3 bg-blue-500"></div><div className="w-3 h-3 bg-blue-500"></div></div> UNDP</div>
          <div className="font-sans font-bold text-xl leading-tight text-slate-700">OPEN SOCIETY<br />FOUNDATIONS</div>
          <div className="font-sans text-xl tracking-tight flex items-center gap-2 text-slate-700"><Globe2 className="h-6 w-6 text-blue-600" /> FORD FOUNDATION</div>
        </div>
      </div>
    </div>
  )
}

// Add CSS animation for floating elements globally
if (typeof document !== 'undefined' && !document.getElementById('float-animation')) {
  const style = document.createElement('style');
  style.id = 'float-animation';
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }
  `;
  document.head.appendChild(style);
}
