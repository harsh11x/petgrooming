import type React from "react"
import Link from "next/link"
import { PawPrint } from "@/components/icons"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left side - decorative */}
      <div className="relative hidden w-1/2 bg-primary lg:block">
        <div className="absolute inset-0 bg-[url('/happy-dogs-and-cats-at-grooming-salon.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20">
              <PawPrint className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-primary-foreground">PawPerfect</span>
          </Link>

          <div className="space-y-6">
            <blockquote className="text-xl italic text-primary-foreground/90">
              "PawPerfect made booking grooming appointments so easy! Max always comes home looking amazing and smelling
              fresh."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary-foreground/20" />
              <div>
                <p className="font-semibold text-primary-foreground">Sarah Johnson</p>
                <p className="text-sm text-primary-foreground/70">Pet Parent of Max & Luna</p>
              </div>
            </div>
          </div>

          <div className="flex gap-6 text-sm text-primary-foreground/70">
            <Link href="/privacy" className="hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <PawPrint className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">PawPerfect</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  )
}
