"use client"

import { useState } from "react"
import { Bot, X, Send, Sparkles, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: "assistant", text: "สวัสดีครับ! ผมเป็น AI Consultant ประจำระบบ KMS ของคุณ มีอะไรให้ผมช่วยสรุปความรู้หรือแนะนำข้อมูลนวัตกรรมไหมครับ?" }
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    const newMessages = [...messages, { role: "user", text: input }]
    setMessages(newMessages)
    setInput("")

    // Simulate AI thinking
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: "assistant", 
        text: "จากการวิเคราะห์คลังความรู้ (Knowledge Tank) ล่าสุด พบว่ามีเนื้อหาที่เกี่ยวข้องกับคำถามของคุณ 3 รายการ ผมแนะนำให้คุณลองอ่าน 'Smart Energy ROI Analysis' ในหมวดนวัตกรรมครับ" 
      }])
    }, 1000)
  }

  return (
    <>
      <Button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl bg-blue-600 hover:bg-blue-700 text-white animate-float z-50 p-0"
      >
        <Sparkles className="h-6 w-6" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold">KMS AI Assistant</DialogTitle>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[10px] text-blue-100 font-medium uppercase tracking-wider">Online & Thinking</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <Input 
                placeholder="พิมพ์คำถามของคุณที่นี่..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="rounded-xl bg-slate-50 border-none focus-visible:ring-blue-600 h-11"
              />
              <Button onClick={handleSend} className="h-11 w-11 rounded-xl bg-blue-600 hover:bg-blue-700 p-0">
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
              {["สรุป KM ROI", "ดูเทรนด์นวัตกรรม", "จองคิวที่ปรึกษา"].map(tag => (
                <Badge 
                  key={tag} 
                  variant="outline" 
                  className="cursor-pointer hover:bg-blue-50 hover:text-blue-600 border-slate-200 text-slate-500 whitespace-nowrap px-3 py-1 rounded-full text-[10px]"
                  onClick={() => setInput(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
