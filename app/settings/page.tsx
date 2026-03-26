'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Text, Button } from '@/components/atoms'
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
        <Text level="h2" className="text-gray-900 mb-2">
          Settings
        </Text>
        <Text level="body" className="text-gray-600">
          Manage your account preferences and application settings
        </Text>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-lg shadow border border-gray-200 mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <Text level="h4" className="text-gray-900">
            Profile Settings
          </Text>
        </div>
        <div className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block mb-2">
              <Text level="label">Full Name</Text>
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2">
              <Text level="label">Email Address</Text>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button variant="primary">Save Changes</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-lg shadow border border-gray-200 mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <Text level="h4" className="text-gray-900">
            Preferences
          </Text>
        </div>
        <div className="p-6 space-y-6">
          {/* Theme */}
          <div>
            <label className="block mb-3">
              <Text level="label">Theme</Text>
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div>
              <Text level="label">Email Notifications</Text>
              <Text level="small" className="text-gray-600 mt-1">
                Receive updates about your campaigns and account activity
              </Text>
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
      <div className="bg-white rounded-lg shadow border border-gray-200 mb-6 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <Text level="h4" className="text-gray-900">
            API & Integrations
          </Text>
        </div>
        <div className="p-6">
          <Text level="body" className="text-gray-600 mb-4">
            Coming in Phase 1.6 - API documentation and integration options will be available here.
          </Text>
          <Button variant="secondary" disabled>
            View API Documentation
          </Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-red-200 bg-red-100">
          <Text level="h4" className="text-red-900">
            ⚠️ Danger Zone
          </Text>
        </div>
        <div className="p-6">
          <Text level="body" className="text-red-800 mb-4">
            These actions are irreversible. Please be careful.
          </Text>
          <Button variant="danger" disabled>
            Delete Account
          </Button>
          <Text level="small" className="text-red-700 mt-2">
            Account deletion will be available in Phase 1.6
          </Text>
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <Text level="h5" className="text-blue-900 mb-2">
          ℹ️ About Settings
        </Text>
        <Text level="small" className="text-blue-800">
          This settings page is fully functional and ready for data binding to your backend.
          In Phase 1.3+, these settings will be saved to your user profile via the API.
        </Text>
      </div>
    </DashboardLayout>
  )
}
