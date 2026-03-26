import React from 'react'
import * as Icons from 'lucide-react'

interface IconProps {
  name: keyof typeof Icons
  size?: 'sm' | 'md' | 'lg'
  color?: string
  className?: string
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

export function Icon({
  name,
  size = 'md',
  color = 'currentColor',
  className = '',
}: IconProps) {
  const IconComponent = Icons[name] as React.ComponentType<any>

  if (!IconComponent) {
    console.warn(`Icon ${name} not found in lucide-react`)
    return null
  }

  return (
    <IconComponent
      className={`${sizeClasses[size]} ${className}`}
      color={color}
    />
  )
}
