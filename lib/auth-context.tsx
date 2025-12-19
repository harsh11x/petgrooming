"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User } from "@/lib/data"
import { mockUsers } from "@/lib/data"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>
  loginWithApple: () => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for stored session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("pawperfect_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in production, this would be a real API call
    const foundUser = mockUsers.find((u) => u.email === email)
    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("pawperfect_user", JSON.stringify(foundUser))
      return { success: true }
    }

    // For demo, create a new user if not found
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name: email.split("@")[0],
      phone: "",
      role: "client",
      createdAt: new Date(),
    }
    setUser(newUser)
    localStorage.setItem("pawperfect_user", JSON.stringify(newUser))
    return { success: true }
  }

  const register = async (data: RegisterData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const existingUser = mockUsers.find((u) => u.email === data.email)
    if (existingUser) {
      return { success: false, error: "Email already registered" }
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: "client",
      createdAt: new Date(),
    }
    setUser(newUser)
    localStorage.setItem("pawperfect_user", JSON.stringify(newUser))
    return { success: true }
  }

  const loginWithGoogle = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    // Mock Google OAuth
    const googleUser: User = {
      id: `google-${Date.now()}`,
      email: "user@gmail.com",
      name: "Google User",
      phone: "",
      role: "client",
      avatar: "/google-user-avatar.png",
      createdAt: new Date(),
    }
    setUser(googleUser)
    localStorage.setItem("pawperfect_user", JSON.stringify(googleUser))
    return { success: true }
  }

  const loginWithApple = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    // Mock Apple OAuth
    const appleUser: User = {
      id: `apple-${Date.now()}`,
      email: "user@icloud.com",
      name: "Apple User",
      phone: "",
      role: "client",
      createdAt: new Date(),
    }
    setUser(appleUser)
    localStorage.setItem("pawperfect_user", JSON.stringify(appleUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("pawperfect_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        loginWithGoogle,
        loginWithApple,
        logout,
      }}
    >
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
