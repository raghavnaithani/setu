"use client"

import React from "react"

export function Button({ children, className = "", ...rest }: any) {
  return (
    <button {...rest} className={`inline-flex items-center justify-center ${className}`}>
      {children}
    </button>
  )
}
