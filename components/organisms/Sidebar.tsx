'use client'

import { Text } from '@/components/atoms'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarItem {
  label: string
  href: string
  icon: string
  badge?: number
}

interface SidebarProps {
  items?: SidebarItem[]
}

const defaultItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { label: 'Campaigns', href: '/campaigns', icon: '📢' },
  { label: 'Accounts', href: '/accounts', icon: '🔗' },
  { label: 'Analytics', href: '/analytics', icon: '📈' },
  { label: 'Settings', href: '/settings', icon: '⚙️' },
]

export function Sidebar({ items = defaultItems }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 h-screen overflow-y-auto">
      <nav className="p-4">
        <div className="space-y-1">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center justify-between px-4 py-3 rounded-lg
                  transition-all duration-200 group
                  ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <Text
                    level="body"
                    className={`font-medium ${
                      isActive ? 'text-white' : 'text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Text>
                </div>
                {item.badge && (
                  <span
                    className={`
                      px-2 py-1 text-xs font-semibold rounded-full
                      ${
                        isActive
                          ? 'bg-blue-400 text-white'
                          : 'bg-gray-300 text-gray-700'
                      }
                    `}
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
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white w-64">
        <Text level="small" className="text-gray-600 text-center">
          <span className="inline-block">Bellfone Dash v0.1.0</span>
        </Text>
      </div>
    </aside>
  )
}
