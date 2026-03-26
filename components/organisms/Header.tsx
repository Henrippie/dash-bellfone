'use client'

import { Text } from '@/components/atoms'
import Link from 'next/link'
import { useState } from 'react'

interface HeaderProps {
  title?: string
  showUserMenu?: boolean
  userName?: string
  onLogout?: () => void
}

export function Header({
  title = 'Dashboard',
  showUserMenu = true,
  userName = 'User',
  onLogout,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Logo + Title */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Text level="h4" className="text-white">
              BD
            </Text>
          </div>
          <div>
            <Text level="h5" className="text-gray-900">
              Bellfone
            </Text>
            <Text level="small" className="text-gray-500">
              Dashboard
            </Text>
          </div>
        </Link>
      </div>

      {/* Title */}
      <div className="flex-1 ml-8">
        <Text level="h4" className="text-gray-900">
          {title}
        </Text>
      </div>

      {/* Right Actions */}
      {showUserMenu && (
        <div className="flex items-center gap-4">
          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <Text level="small" className="text-gray-700 font-bold">
                  {userName.charAt(0).toUpperCase()}
                </Text>
              </div>
              <Text level="small" className="text-gray-700">
                {userName}
              </Text>
              <svg
                className={`w-4 h-4 text-gray-600 transition-transform ${
                  isMenuOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-3 border-b border-gray-200">
                  <Text level="small" className="text-gray-500">
                    Logged in as
                  </Text>
                  <Text level="h5" className="text-gray-900">
                    {userName}
                  </Text>
                </div>
                <button
                  onClick={() => {
                    setIsMenuOpen(false)
                    onLogout?.()
                  }}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
