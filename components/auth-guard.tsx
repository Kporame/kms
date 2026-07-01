"use client"

import { useAuth } from "@/lib/auth"
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const publicPaths = ["/login", "/welcome"]
    if (!isLoading && !user && !publicPaths.includes(pathname)) {
      router.push("/welcome")
    }
  }, [user, isLoading, pathname, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-500 font-sans">กำลังตรวจสอบสิทธิ์...</p>
        </div>
      </div>
    )
  }

  const publicPaths = ["/login", "/welcome"]
  if (!user && !publicPaths.includes(pathname)) {
    return null
  }

  return <>{children}</>
}
