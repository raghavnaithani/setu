import React from "react"

export function SecureHeader({ userRole = "", userName = "" }: any) {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-700 py-4 px-4">
      <div className="container flex items-center justify-between">
        <div className="font-bold">SecureGIG</div>
        <div className="text-sm text-slate-300">{userName} • {userRole}</div>
      </div>
    </header>
  )
}
