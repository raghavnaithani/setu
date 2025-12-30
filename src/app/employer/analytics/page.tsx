"use client"

import { useAuth } from "@/context/auth"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function EmployerAnalyticsPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push("/auth/login")
  }, [user, router])

  if (!user) return <div className="container py-16 text-center text-primary-foreground">Redirecting to login...</div>

  return (
    <main className="container py-16 min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-primary-foreground mb-8">Analytics</h1>
        <p className="muted text-center text-sm mb-6">High level metrics and operational dashboards</p>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="app-card text-center">
            <h3 className="text-lg font-semibold text-muted">Jobs Completed</h3>
            <p className="text-2xl font-bold text-primary-foreground">Placeholder</p>
          </div>
          <div className="app-card text-center">
            <h3 className="text-lg font-semibold text-muted">Worker Performance</h3>
            <p className="text-2xl font-bold text-primary-foreground">Placeholder</p>
          </div>
        </section>
      </div>
    </main>
  )
}
