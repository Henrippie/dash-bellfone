'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Megaphone, Link2, TrendingUp, Settings } from 'lucide-react'

interface SidebarItem {
  label: string
  href: string
  icon: React.ReactNode
  badge?: number
}

interface SidebarProps {
  items?: SidebarItem[]
}

const defaultItems: SidebarItem[] = [
  { label: 'Painel de Controle', href: '/dashboard', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Campanhas', href: '/campaigns', icon: <Megaphone className="w-5 h-5" /> },
  { label: 'Contas', href: '/accounts', icon: <Link2 className="w-5 h-5" /> },
  { label: 'Analytics', href: '/analytics', icon: <TrendingUp className="w-5 h-5" /> },
  { label: 'Configurações', href: '/settings', icon: <Settings className="w-5 h-5" /> },
]

export function Sidebar({ items = defaultItems }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className="w-64 border-r h-screen overflow-y-auto"
      style={{
        background: 'hsl(0 0% 4%)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      <nav className="p-4">
        <div className="space-y-1">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group"
                style={{
                  background: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  color: isActive ? 'hsl(220 90% 55%)' : 'hsl(0 0% 50%)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div style={{ color: isActive ? 'hsl(220 90% 55%)' : 'hsl(0 0% 50%)' }}>
                    {item.icon}
                  </div>
                  <span
                    className="font-medium text-sm transition-colors"
                    style={{
                      color: isActive ? 'hsl(0 0% 95%)' : 'hsl(0 0% 50%)',
                      fontFamily: 'Space Grotesk',
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                {item.badge && (
                  <span
                    className="px-2 py-1 text-xs font-semibold rounded-full"
                    style={{
                      background: isActive ? 'rgba(220, 130, 255, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                      color: isActive ? 'hsl(220 90% 55%)' : 'hsl(0 0% 50%)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div
        className="absolute bottom-0 left-0 right-0 p-4 border-t w-64 text-center"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
        }}
      >
        <span className="text-xs text-[hsl(0_0%_60%)] font-medium tracking-wide">
          Bellfone Dash v0.1.0
        </span>
      </div>
    </aside>
  )
}
