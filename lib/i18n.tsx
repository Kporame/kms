"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

export type Language = 'th' | 'en'

// Dictionary for translations
const translations = {
  th: {
    // Layout & General
    "app.title": "ระบบจัดการองค์ความรู้และนวัตกรรม",
    
    // Dashboard Header
    "dashboard.search.placeholder": "ค้นหาความรู้, ไอเดีย, หรือเพื่อนร่วมงาน...",
    
    // Dashboard Banner
    "dashboard.banner.tag": "กิจกรรมแนะนำ",
    "dashboard.banner.title": "ร่วมแชร์ไอเดีย \"Smart Office 2024\" ลุ้นรับรางวัลใหญ่!",
    "dashboard.banner.desc": "เปิดรับข้อเสนอสุดยอดนวัตกรรมเพื่อเปลี่ยนออฟฟิศให้เป็นพื้นที่แห่งอนาคต ถึงวันที่ 30 พฤษภาคมนี้",
    "dashboard.banner.btn1": "ส่งผลงานเลย",
    "dashboard.banner.btn2": "ดูรายละเอียด",

    // Dashboard Stats
    "dashboard.stats.knowledge": "จำนวนองค์ความรู้",
    "dashboard.stats.innovation": "โครงการนวัตกรรม",
    "dashboard.stats.users": "จำนวนผู้ใช้งาน",

    // Quick Access
    "dashboard.quick.title": "เมนูด่วน",
    "dashboard.quick.submit": "ส่งความรู้ใหม่",
    "dashboard.quick.bookmark": "บุ๊กมาร์กของฉัน",
    "dashboard.quick.community": "ชุมชนภายใน",
    "dashboard.quick.activity": "กิจกรรมและอีเวนต์",
    "dashboard.quick.quiz": "ทำแบบทดสอบ",
    "dashboard.quick.expert": "ค้นหาผู้เชี่ยวชาญ",

    // Sidebar
    "sidebar.menu": "เมนู",
    "sidebar.tags": "แท็กยอดฮิต",
    "sidebar.admin": "จัดการระบบ",
    "sidebar.settings": "ตั้งค่า",
    "sidebar.logout": "ออกจากระบบ",
    "menu.dashboard": "หน้าหลัก",
    "menu.knowledge": "คลังความรู้",
    "menu.recent": "ประวัติเข้าชมล่าสุด",
    "menu.graph": "แผนผังความรู้",
    "menu.community": "ชุมชนนักปฏิบัติ",
    "menu.survey": "แบบสอบถาม",
    "menu.innovation": "นวัตกรรม",
    "menu.activities": "กิจกรรม",
    "menu.challenge": "แบบทดสอบ",
    "menu.review": "รอตรวจสอบ",
    "menu.team": "ทีมของฉัน",
    "menu.executive": "ภาพรวมผู้บริหาร",
    "menu.reports": "รายงาน",

    // Sections
    "dashboard.section.recommended": "เนื้อหาแนะนำ",
    "dashboard.section.viewAll": "ดูทั้งหมด",
    "dashboard.section.news": "ข่าวสาร & ประกาศ",
    "dashboard.section.trending": "หัวข้อยอดฮิต",
    "dashboard.section.activityFeed": "ความเคลื่อนไหวล่าสุด",
    "dashboard.section.pointSummary": "สรุปคะแนนสะสม",
    "dashboard.section.badges": "เหรียญรางวัลของฉัน",

    // Notifications
    "dashboard.toast.new_notif_title": "คุณมี 3 การแจ้งเตือนใหม่",
    "dashboard.toast.new_notif_desc": "มีเอกสารใหม่ในหมวดหมู่ Technical ที่คุณติดตาม",

    // Activity Feed & Points
    "dashboard.activity.viewAll": "ดูประวัติทั้งหมด",
    "dashboard.pointSummary.nextLevel": "อีก 150 แต้ม เพื่อเลื่อนเป็นระดับ \"Expert\"",
    "dashboard.pointSummary.thisWeek": "สัปดาห์นี้",
    "dashboard.badges.viewAll": "ดูรางวัลทั้งหมด",

    // Mock Data (Recommended)
    "mock.rec.1.title": "คู่มือการใช้ AI ในองค์กร",
    "mock.rec.2.title": "เทคนิคการบริหารเวลาแบบ Agile",
    "mock.rec.3.title": "ความลับของการสื่อสารที่มีประสิทธิภาพ",
    
    // Mock Data (News)
    "mock.news.1.title": "ประกาศระบบ KM จะปิดปรับปรุงเพื่ออัปเกรด AI ใหม่ ในวันเสาร์นี้",
    "mock.news.2.title": "นโยบายสวัสดิการพนักงานใหม่ประจำไตรมาส 2 พร้อมใช้งานแล้ว",

    // Mock Data (Activities)
    "mock.act.1.user": "สมชาย ใจดี",
    "mock.act.1.action": "เพิ่มเอกสารใหม่",
    "mock.act.1.target": "คู่มือความปลอดภัย",
    "mock.act.1.time": "5 นาทีที่แล้ว",
    
    "mock.act.2.user": "วิภา สุขสันต์",
    "mock.act.2.action": "อนุมัติไอเดีย",
    "mock.act.2.target": "Smart Office",
    "mock.act.2.time": "1 ชม. ที่แล้ว",

    "mock.act.3.user": "มานะ อดทน",
    "mock.act.3.action": "ทำ Quiz สำเร็จ",
    "mock.act.3.target": "Data Privacy",
    "mock.act.3.time": "2 ชม. ที่แล้ว",

    // Misc
    "misc.points": "แต้ม",
    "misc.views": "เข้าชม",
    "misc.by": "โดย",
  },
  en: {
    // Layout & General
    "app.title": "KM & Innovation Platform",
    
    // Dashboard Header
    "dashboard.search.placeholder": "Search knowledge, ideas, or colleagues...",
    
    // Dashboard Banner
    "dashboard.banner.tag": "Featured Event",
    "dashboard.banner.title": "Share your \"Smart Office 2024\" ideas and win!",
    "dashboard.banner.desc": "Submit your top innovative ideas to transform our office into the workspace of the future by May 30th.",
    "dashboard.banner.btn1": "Submit Now",
    "dashboard.banner.btn2": "View Details",

    // Dashboard Stats
    "dashboard.stats.knowledge": "Total Knowledge",
    "dashboard.stats.innovation": "Innovation Projects",
    "dashboard.stats.users": "Active Users",

    // Quick Access
    "dashboard.quick.title": "Quick Access",
    "dashboard.quick.submit": "Submit Knowledge",
    "dashboard.quick.bookmark": "My Bookmark",
    "dashboard.quick.community": "Internal Community",
    "dashboard.quick.activity": "Activity Center",
    "dashboard.quick.quiz": "Take a Quiz",
    "dashboard.quick.expert": "Expert Search",

    // Sidebar
    "sidebar.menu": "Menu",
    "sidebar.tags": "Popular Tags",
    "sidebar.admin": "Admin Management",
    "sidebar.settings": "Settings",
    "sidebar.logout": "Log out",
    "menu.dashboard": "Dashboard",
    "menu.knowledge": "Knowledge Tank",
    "menu.recent": "Recent Views",
    "menu.graph": "Knowledge Graph",
    "menu.community": "Community Feed",
    "menu.survey": "Survey & Consultation",
    "menu.innovation": "Innovation Tank",
    "menu.activities": "Activity Center",
    "menu.challenge": "Knowledge Challenge",
    "menu.review": "Review Center",
    "menu.team": "Team Dashboard",
    "menu.executive": "Executive Overview",
    "menu.reports": "Strategic Reports",

    // Sections
    "dashboard.section.recommended": "Recommended Content",
    "dashboard.section.viewAll": "View All",
    "dashboard.section.news": "News & Announcements",
    "dashboard.section.trending": "Trending Topics",
    "dashboard.section.activityFeed": "Activity Feed",
    "dashboard.section.pointSummary": "Point Summary",
    "dashboard.section.badges": "My Badges",

    // Notifications
    "dashboard.toast.new_notif_title": "You have 3 new notifications",
    "dashboard.toast.new_notif_desc": "There is a new document in the Technical category you follow",

    // Activity Feed & Points
    "dashboard.activity.viewAll": "View All Activity",
    "dashboard.pointSummary.nextLevel": "150 more points to reach \"Expert\" level",
    "dashboard.pointSummary.thisWeek": "this week",
    "dashboard.badges.viewAll": "View All Badges",

    // Mock Data (Recommended)
    "mock.rec.1.title": "Enterprise AI Usage Guide",
    "mock.rec.2.title": "Agile Time Management Techniques",
    "mock.rec.3.title": "Secrets to Effective Communication",
    
    // Mock Data (News)
    "mock.news.1.title": "KM system will be down for AI upgrade this Saturday",
    "mock.news.2.title": "New Q2 Employee Welfare Policy is now available",

    // Mock Data (Activities)
    "mock.act.1.user": "Somchai Jaidee",
    "mock.act.1.action": "added new document",
    "mock.act.1.target": "Safety Manual",
    "mock.act.1.time": "5 mins ago",
    
    "mock.act.2.user": "Wipa Suksan",
    "mock.act.2.action": "approved idea",
    "mock.act.2.target": "Smart Office",
    "mock.act.2.time": "1 hour ago",

    "mock.act.3.user": "Mana Odtol",
    "mock.act.3.action": "completed Quiz",
    "mock.act.3.target": "Data Privacy",
    "mock.act.3.time": "2 hours ago",

    // Misc
    "misc.points": "Points",
    "misc.views": "views",
    "misc.by": "by",
  }
}

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('th')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language
    if (savedLang && (savedLang === 'th' || savedLang === 'en')) {
      setLanguage(savedLang)
    }
    setMounted(true)
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const toggleLanguage = () => {
    handleSetLanguage(language === 'th' ? 'en' : 'th')
  }

  const t = (key: string, fallback?: string) => {
    if (!mounted) return fallback || key;
    const dictionary = translations[language] as Record<string, string>;
    return dictionary[key] || fallback || key;
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage: handleSetLanguage, toggleLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
