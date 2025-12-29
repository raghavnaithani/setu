import React from "react"

export function Card({ children, className = "", ...rest }: any) {
  return (
    <div className={`rounded-md border border-slate-700 bg-slate-800 p-4 ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className = "", ...rest }: any) {
  return (
    <div className={`mb-2 ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = "", ...rest }: any) {
  return (
    <h3 className={`text-lg font-semibold ${className}`} {...rest}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className = "", ...rest }: any) {
  return (
    <p className={`text-sm text-slate-300 ${className}`} {...rest}>
      {children}
    </p>
  )
}

export function CardContent({ children, className = "", ...rest }: any) {
  return (
    <div className={`pt-2 ${className}`} {...rest}>
      {children}
    </div>
  )
}
