'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { useState } from 'react'

export default function SettingsPage() {
  const [userName, setUserName] = useState('John Doe')
  const [email, setEmail] = useState('john@company.com')
  const [notifications, setNotifications] = useState(true)
  const [theme, setTheme] = useState('light')

  return (
    <DashboardLayout
      title="Settings"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
          Settings
        </h1>
        <p className="text-[hsl(0_0%_70%)]">
          Manage your account preferences and application settings
        </p>
      </div>

      {/* Profile Settings */}
      <div className="rounded-xl backdrop-blur-sm border mb-6 overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.02)' }}>
          <h3 className="text-lg font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
            Profile Settings
          </h3>
        </div>
        <div className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block mb-2">
              <span className="text-sm font-medium text-[hsl(0_0%_95%)]">Full Name</span>
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'hsl(0 0% 95%)',
              }}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2">
              <span className="text-sm font-medium text-[hsl(0_0%_95%)]">Email Address</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'hsl(0 0% 95%)',
              }}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <button className="px-6 py-2 rounded-lg font-medium transition-all" style={{ background: 'hsl(220 90% 55%)', color: 'white' }}>
              Save Changes
            </button>
            <button className="px-6 py-2 rounded-lg font-medium transition-all" style={{ background: 'rgba(255, 255, 255, 0.08)', color: 'hsl(0 0% 95%)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="rounded-xl backdrop-blur-sm border mb-6 overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.02)' }}>
          <h3 className="text-lg font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
            Preferences
          </h3>
        </div>
        <div className="p-6 space-y-6">
          {/* Theme */}
          <div>
            <label className="block mb-3">
              <span className="text-sm font-medium text-[hsl(0_0%_95%)]">Theme</span>
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'hsl(0 0% 95%)',
              }}
            >
              <option value="light" style={{ background: 'hsl(0 0% 5%)', color: 'hsl(0 0% 95%)' }}>Light</option>
              <option value="dark" style={{ background: 'hsl(0 0% 5%)', color: 'hsl(0 0% 95%)' }}>Dark</option>
              <option value="auto" style={{ background: 'hsl(0 0% 5%)', color: 'hsl(0 0% 95%)' }}>Auto (System)</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium text-[hsl(0_0%_95%)]">Email Notifications</span>
              <p className="text-sm text-[hsl(0_0%_70%)] mt-1">
                Receive updates about your campaigns and account activity
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>
        </div>
      </div>

      {/* API & Integrations */}
      <div className="rounded-xl backdrop-blur-sm border mb-6 overflow-hidden" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.02)' }}>
          <h3 className="text-lg font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
            API & Integrations
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-[hsl(0_0%_70%)] mb-4">
            Coming in Phase 1.6 - API documentation and integration options will be available here.
          </p>
          <button className="px-6 py-2 rounded-lg font-medium transition-all opacity-50 cursor-not-allowed" style={{ background: 'rgba(255, 255, 255, 0.08)', color: 'hsl(0 0% 95%)', border: '1px solid rgba(255, 255, 255, 0.1)' }} disabled>
            View API Documentation
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border overflow-hidden mb-8" style={{ background: 'rgba(255, 0, 0, 0.05)', borderColor: 'rgba(255, 0, 0, 0.2)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 0, 0, 0.2)', background: 'rgba(255, 0, 0, 0.1)' }}>
          <h3 className="text-lg font-bold" style={{ color: 'hsl(0 84% 60%)' }}>
            ⚠️ Danger Zone
          </h3>
        </div>
        <div className="p-6">
          <p className="text-sm mb-4" style={{ color: 'hsl(0 84% 60%)' }}>
            These actions are irreversible. Please be careful.
          </p>
          <button className="px-6 py-2 rounded-lg font-medium transition-all opacity-50 cursor-not-allowed" style={{ background: 'rgba(255, 0, 0, 0.3)', color: 'hsl(0 84% 60%)' }} disabled>
            Delete Account
          </button>
          <p className="text-xs mt-2" style={{ color: 'hsl(0 84% 60%)' }}>
            Account deletion will be available in Phase 1.6
          </p>
        </div>
      </div>

      {/* Info Box */}
      <div className="rounded-xl backdrop-blur-sm border p-6" style={{ borderColor: 'rgba(220, 100, 255, 0.3)', background: 'rgba(255, 255, 255, 0.02)', boxShadow: '0 0 60px rgba(220, 100, 255, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.05)' }}>
        <h3 className="text-lg font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
          ℹ️ About Settings
        </h3>
        <p className="text-sm text-[hsl(0_0%_70%)]">
          This settings page is fully functional and ready for data binding to your backend.
          In Phase 1.3+, these settings will be saved to your user profile via the API.
        </p>
      </div>
    </DashboardLayout>
  )
}
