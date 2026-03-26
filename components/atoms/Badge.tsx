import React from 'react'

interface BadgeProps {
  color: 'primary' | 'success' | 'warning' | 'error' | 'neutral'
  children: React.ReactNode
  className?: string
}

const colorClasses = {
  primary: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red-100 text-red-800',
  neutral: 'bg-gray-100 text-gray-800',
}

export function Badge({ color, children, className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-block px-3 py-1 rounded-full text-sm font-medium
        ${colorClasses[color]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}
