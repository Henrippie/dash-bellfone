import React from 'react'

interface TextProps {
  level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'small' | 'label'
  children: React.ReactNode
  className?: string
  as?: React.ElementType
}

const levelClasses = {
  h1: 'text-4xl font-bold tracking-tight',
  h2: 'text-3xl font-bold tracking-tight',
  h3: 'text-2xl font-bold',
  h4: 'text-xl font-semibold',
  h5: 'text-lg font-semibold',
  h6: 'text-base font-semibold',
  body: 'text-base',
  small: 'text-sm',
  label: 'text-sm font-medium',
}

const defaultTag = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  small: 'p',
  label: 'label',
}

export function Text({
  level,
  children,
  className = '',
  as,
}: TextProps) {
  const Tag = as || (defaultTag[level] as React.ElementType)

  return (
    <Tag className={`${levelClasses[level]} ${className}`}>
      {children}
    </Tag>
  )
}
