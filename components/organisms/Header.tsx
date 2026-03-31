'use client'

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
    <header
      className="h-16 border-b flex items-center justify-between px-6 backdrop-blur-sm"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Logo + Title */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{
              background: 'linear-gradient(135deg, rgba(220, 130, 255, 0.3), rgba(34, 220, 255, 0.3))',
              color: 'hsl(0 0% 95%)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            BD
          </div>
          <div>
            <h3 className="text-sm font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
              Bellfone
            </h3>
            <p className="text-xs text-[hsl(0_0%_65%)]">Painel</p>
          </div>
        </Link>
      </div>

      {/* Title */}
      <div className="flex-1 ml-8">
        <h2 className="text-lg font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
          {title}
        </h2>
      </div>

      {/* Right Actions */}
      {showUserMenu && (
        <div className="flex items-center gap-4">
          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:scale-105"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: 'linear-gradient(135deg, rgba(220, 130, 255, 0.4), rgba(34, 220, 255, 0.4))',
                  color: 'hsl(0 0% 95%)',
                }}
              >
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                {userName}
              </span>
              <svg
                className={`w-4 h-4 text-[hsl(0_0%_50%)] transition-transform ${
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
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl backdrop-blur-sm border z-50 overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                  boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)',
                }}
              >
                <div
                  className="p-3 border-b"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
                >
                  <p className="text-xs text-[hsl(0_0%_65%)]">Conectado como</p>
                  <h4 className="text-sm font-semibold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
                    {userName}
                  </h4>
                </div>
                <button
                  onClick={() => {
                    setIsMenuOpen(false)
                    onLogout?.()
                  }}
                  className="w-full text-left px-4 py-3 transition-colors text-sm font-medium"
                  style={{ color: 'hsl(0 65% 45%)' }}
                >
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
