import React from 'react'
import { Input, Text } from '@/components/atoms'

interface FormFieldProps {
  label: string
  name: string
  type?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
}

export function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required,
}: FormFieldProps) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block mb-2">
        <Text level="label">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Text>
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        error={error}
      />
    </div>
  )
}
