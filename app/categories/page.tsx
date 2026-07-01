"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { 
  FolderOpen, 
  ChevronRight, 
  FileText,
  Plus,
  Search
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const categories = [
  { name: "Technical", icon: "💻", count: 450, description: "Technical guides, API docs, and architecture" },
  { name: "Human Resources", icon: "👥", count: 120, description: "Policies, benefits, and onboarding" },
  { name: "Sales", icon: "💰", count: 85, description: "Sales scripts, product sheets, and CRM" },
  { name: "Marketing", icon: "📢", count: 150, description: "Brand assets, campaigns, and reports" },
  { name: "Design", icon: "🎨", count: 200, description: "UI/UX patterns, design systems, and assets" },
  { name: "Finance", icon: "📈", count: 45, description: "Expense reports, budgets, and invoices" },
]

export default function CategoriesPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50/50 dark:bg-slate-950">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 px-6 backdrop-blur-md dark:bg-slate-900/80">
            <SidebarTrigger className="lg:hidden" />
            <h1 className="text-xl font-bold">หมวดหมู่ความรู้</h1>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" /> เพิ่มหมวดหมู่
              </Button>
            </div>
          </header>

          <div className="p-6 space-y-6">
            <div className="relative max-w-md">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input placeholder="ค้นหาหมวดหมู่..." className="pl-9" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <Card key={cat.name} className="group hover:shadow-lg transition-all cursor-pointer border-slate-200 dark:border-slate-800">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="text-3xl">{cat.icon}</div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        {cat.count}
                      </div>
                    </div>
                    <CardTitle className="mt-4">{cat.name}</CardTitle>
                    <CardDescription>{cat.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between p-0 group-hover:text-blue-600">
                      ดูเอกสารทั้งหมด
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}
