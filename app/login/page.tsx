'use client'

import { useState } from 'react'
import { Button, Input, Text } from '@/components/atoms'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    // Simulated OAuth flow
    setTimeout(() => {
      setIsLoading(false)
      alert('Google OAuth flow would start here')
    }, 1500)
  }

  const handleMetaLogin = async () => {
    setIsLoading(true)
    // Simulated OAuth flow
    setTimeout(() => {
      setIsLoading(false)
      alert('Meta OAuth flow would start here')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Text level="h3" className="text-white">
                BD
              </Text>
            </div>
            <Text level="h2">Bellfone Dash</Text>
          </div>
          <Text level="body" className="text-gray-600">
            Unified Google Ads + Meta Ads Dashboard
          </Text>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <Text level="h4" className="mb-2">
            Welcome Back
          </Text>
          <Text level="small" className="text-gray-600 mb-6">
            Sign in to manage your advertising campaigns
          </Text>

          {/* Email Input */}
          <div className="mb-6">
            <Input
              type="email"
              placeholder="you@example.com"
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3 mb-6">
            <Button
              variant="primary"
              size="lg"
              className="w-full flex items-center justify-center gap-2"
              onClick={handleGoogleLogin}
              isLoading={isLoading}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </Button>

            <Button
              variant="secondary"
              size="lg"
              className="w-full flex items-center justify-center gap-2"
              onClick={handleMetaLogin}
              isLoading={isLoading}
            >
              <svg className="w-5 h-5 fill-gray-900" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
              </svg>
              Sign in with Meta
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Email Login */}
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            disabled={!email}
          >
            Continue with Email
          </Button>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-gray-600">
            <p>By signing in, you agree to our Terms & Privacy Policy</p>
          </div>
        </div>

        {/* Demo Info */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Text level="small" className="text-blue-900">
            <strong>Demo Mode:</strong> This is a visual preview. OAuth integration coming in Phase 1.3
          </Text>
        </div>
      </div>
    </div>
  )
}
