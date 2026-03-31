'use client'

import { Header } from '@/components/organisms/Header'
import { Sidebar } from '@/components/organisms/Sidebar'
import { ReactNode } from 'react'

interface DashboardLayoutProps {
  children: ReactNode
  title?: string
  userName?: string
  onLogout?: () => void
}

export function DashboardLayout({
  children,
  title = 'Dashboard',
  userName = 'User',
  onLogout,
}: DashboardLayoutProps) {
  return (
    <div className="flex h-screen" style={{ background: 'hsl(0 0% 5%)' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header
          title={title}
          userName={userName}
          onLogout={onLogout}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
