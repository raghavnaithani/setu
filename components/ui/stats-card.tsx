import React from "react"

export function StatsCard({ title, value, subtitle, change, changeType = "neutral", icon: Icon }: any) {
  return (
    <div className="rounded-md border border-slate-700 bg-slate-800 p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-300">{title}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
          {subtitle && <div className="text-sm text-slate-400">{subtitle}</div>}
        </div>
        {Icon && <Icon className="h-8 w-8 text-slate-300" />}
      </div>
      {change && <div className="text-xs text-slate-400 mt-2">{change}</div>}
    </div>
  )
}
