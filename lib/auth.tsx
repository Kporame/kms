"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export type Role = "Employee" | "Manager" | "Admin" | "Executive"

interface User {
  username: string
  role: Role
}

interface AuthContextType {
  user: User | null
  login: (username: string, role: Role) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedUser = sessionStorage.getItem("km_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = (username: string, role: Role) => {
    const newUser = { username, role }
    setUser(newUser)
    sessionStorage.setItem("km_user", JSON.stringify(newUser))
    
    // Redirect based on role
    switch (role) {
      case "Admin":
        router.push("/admin")
        break
      case "Executive":
        router.push("/executive")
        break
      case "Manager":
        router.push("/team")
        break
      default:
        router.push("/")
        break
    }
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem("km_user")
    router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
