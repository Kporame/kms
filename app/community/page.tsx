"use client"

import { useState } from "react"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  User, 
  Send,
  Image as ImageIcon,
  MoreHorizontal,
  Search,
  Hash,
  TrendingUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"

export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      user: "วิภา สุขสันต์",
      role: "Manager",
      content: "ยินดีกับทีม Digital Transformation ที่สามารถนำ AI เข้ามาช่วยลดเวลาการทำงานในแผนก Customer Support ได้กว่า 30% ครับ! 🚀",
      date: "2 ชม. ที่แล้ว",
      likes: 24,
      comments: 5,
      tags: ["Success Story", "AI"]
    },
    {
      id: 2,
      user: "มานะ อดทน",
      role: "Employee",
      content: "มีใครพอจะมีคู่มือการใช้งานเครื่องพิมพ์ 3D รุ่นใหม่ล่าสุดบ้างไหมครับ? กำลังจะเริ่มทำ Prototype โปรเจกต์ใหม่",
      date: "4 ชม. ที่แล้ว",
      likes: 8,
      comments: 12,
      tags: ["Help Needed", "Innovation"]
    }
  ]

  const popularTags = [
    { name: "Innovation", count: 156 },
    { name: "Success Story", count: 142 },
    { name: "AI", count: 98 },
    { name: "Help Needed", count: 87 },
    { name: "Announcement", count: 54 },
    { name: "Knowledge Sharing", count: 42 }
  ]

  const [searchQuery, setSearchQuery] = useState("")
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filteredPosts = posts.filter(post => {
    // 1. Filter by search query (content or tags or user)
    const matchesSearch = 
      searchQuery === "" || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    // 2. Filter by active tag
    const matchesTag = 
      activeTag === null || 
      post.tags.some(tag => tag.toLowerCase() === activeTag.toLowerCase())

    return matchesSearch && matchesTag
  })

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-indigo-600" /> Community Feed
            </h1>
          </header>

          <div className="p-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column: Feed */}
            <div className="md:col-span-2 space-y-6">
              {/* Create Post */}
              <Card className="glass-card shadow-sm border-none">
                <CardContent className="p-4 space-y-4">
                  <div className="flex gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-white/50 backdrop-blur-sm border border-white/60 rounded-2xl px-4 py-2 text-slate-500 text-sm cursor-text hover:bg-white/80 transition-colors">
                      คุณกำลังคิดอะไรอยู่...
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-white/20">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="gap-2 text-slate-600 hover:bg-white/50">
                        <ImageIcon className="h-4 w-4" /> รูปภาพ
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2 text-slate-600 hover:bg-white/50">
                        <ImageIcon className="h-4 w-4" /> วิดีโอ
                      </Button>
                    </div>
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-6">โพสต์</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Feed */}
              {filteredPosts.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  ไม่พบโพสต์ที่ตรงกับการค้นหาของคุณ
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <Card key={post.id} className="glass-card shadow-sm border-none overflow-hidden">
                    <CardHeader className="flex flex-row items-start justify-between p-4 pb-0">
                    <div className="flex gap-3">
                      <Avatar className="h-10 w-10 border border-slate-100 bg-white">
                        <AvatarFallback>{post.user[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-sm">{post.user}</h3>
                          <Badge variant="secondary" className="text-[10px] py-0 bg-white/50">{post.role}</Badge>
                        </div>
                        <p className="text-[10px] text-slate-500">{post.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="p-4 space-y-4">
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {post.content}
                    </p>
                    <div className="flex gap-2">
                      {post.tags.map(tag => (
                        <Badge 
                          key={tag} 
                          variant={activeTag === tag ? "default" : "outline"} 
                          className={`text-[10px] cursor-pointer transition-colors ${
                            activeTag === tag 
                              ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600"
                              : "text-indigo-600 border-indigo-200 bg-indigo-50/50 backdrop-blur-sm hover:bg-indigo-100"
                          }`}
                          onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/20">
                      <div className="flex gap-4">
                        <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors">
                          <ThumbsUp className="h-4 w-4" /> {post.likes}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors">
                          <MessageSquare className="h-4 w-4" /> {post.comments}
                        </button>
                      </div>
                      <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors">
                        <Share2 className="h-4 w-4" /> แชร์
                      </button>
                    </div>
                  </CardContent>
                </Card>
              )))}
            </div>

            {/* Right Column: Search & Tags */}
            <div className="space-y-6">
              {/* Search Bar */}
              <Card className="glass-card shadow-sm border-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Search className="h-4 w-4 text-indigo-600" /> ค้นหาหัวข้อ
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input 
                      placeholder="ค้นหา #แท็ก, คำสำคัญ..." 
                      className="pl-9 h-9 bg-white/50 border-white/60 focus-visible:ring-indigo-500" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  {(searchQuery || activeTag) && (
                    <div className="mt-3">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full text-xs text-slate-500 h-8"
                        onClick={() => {
                          setSearchQuery("")
                          setActiveTag(null)
                        }}
                      >
                        ล้างการค้นหา (Clear)
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Trending Tags */}
              <Card className="glass-card shadow-sm border-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-orange-500" /> แท็กยอดฮิต (Trending)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    {popularTags.map((tag, idx) => (
                      <div 
                        key={tag.name} 
                        className={`flex items-center justify-between group cursor-pointer p-1.5 rounded-md transition-colors ${
                          activeTag === tag.name ? 'bg-indigo-50/80 border border-indigo-100' : 'hover:bg-slate-50/80'
                        }`}
                        onClick={() => setActiveTag(activeTag === tag.name ? null : tag.name)}
                      >
                        <div className={`flex items-center gap-2 text-sm transition-colors ${
                          activeTag === tag.name ? 'text-indigo-700 font-bold' : 'text-slate-700 group-hover:text-indigo-600'
                        }`}>
                          <span className="text-slate-300 font-bold text-xs w-4">{idx + 1}.</span>
                          <Hash className={`h-3.5 w-3.5 ${activeTag === tag.name ? 'text-indigo-600' : 'text-indigo-400'}`} />
                          <span className="font-medium">{tag.name}</span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                          activeTag === tag.name ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 bg-white/50'
                        }`}>{tag.count} โพสต์</span>
                      </div>
                    ))}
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
