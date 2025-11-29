"use client"

import type React from "react"

import { DermStoreProvider } from "@/lib/store"

export function Providers({ children }: { children: React.ReactNode }) {
  return <DermStoreProvider>{children}</DermStoreProvider>
}
