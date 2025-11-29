"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-primary">
            derm.ai
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/analyze"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === "/analyze" ? "text-primary" : "text-muted-foreground",
              )}
            >
              Analyse
            </Link>
            <Link
              href="/history"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === "/history" ? "text-primary" : "text-muted-foreground",
              )}
            >
              History
            </Link>
            <Link
              href="/routine"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === "/routine" ? "text-primary" : "text-muted-foreground",
              )}
            >
              Routine
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
