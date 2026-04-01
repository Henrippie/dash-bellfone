'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { useMetaCampaigns } from '@/hooks/useMetaData'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { useState } from 'react'
import { Banknote, Eye, Zap, CheckCircle2, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

interface MetricCard {
  title: string
  value: string | number
  change: number
  icon: React.ReactNode
}

export default function DashboardPage() {
  const [userName] = useState('John Doe')

  // Use the specific Bellfone account ID
  const BELLFONE_ACCOUNT_ID = 'act_572522605053173'

  const { campaigns, totals, loading } = useMetaCampaigns({
    accountId: BELLFONE_ACCOUNT_ID,
  })

  const handleLogout = () => {
    // Logout disabled for now (auth removed)
    alert('Logout temporarily disabled')
  }

  // Calculate metrics from real data
  const totalSpent = totals?.totalSpent || 0
  const totalImpressions = campaigns.reduce((sum, c) => sum + (c.impressions || 0), 0)
  const totalClicks = campaigns.reduce((sum, c) => sum + (c.clicks || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.conversions || 0), 0)

  const metrics: MetricCard[] = [
    {
      title: 'Gasto Total',
      value: formatCurrency(totalSpent),
      change: 0,
      icon: <Banknote className="w-6 h-6 text-blue-600" />,
    },
    {
      title: 'Impressões',
      value: formatNumber(totalImpressions),
      change: 0,
      icon: <Eye className="w-6 h-6 text-blue-600" />,
    },
    {
      title: 'Cliques',
      value: formatNumber(totalClicks),
      change: 0,
      icon: <Zap className="w-6 h-6 text-blue-600" />,
    },
    {
      title: 'Conversões',
      value: formatNumber(totalConversions),
      change: 0,
      icon: <CheckCircle2 className="w-6 h-6 text-green-600" />,
    },
  ]

  return (
    <DashboardLayout
      title="Painel de Controle"
      userName={userName}
      onLogout={handleLogout}
    >
      {/* Welcome Section */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
          Bem-vindo de volta, {userName}!
        </h1>
        <p className="text-[hsl(0_0%_65%)] text-lg">
          Veja o que está acontecendo com seus anúncios hoje
        </p>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {loading ? (
          // Loading skeleton
          Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-40 rounded-xl backdrop-blur-sm border animate-pulse" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          ))
        ) : (
          metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative"
            >
              <div
                className="relative p-6 rounded-xl backdrop-blur-sm border transition-all duration-300"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderColor: 'rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 0 60px rgba(255, 255, 255, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
                }}
              >
                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'radial-gradient(circle, rgba(220, 130, 255, 0.1), transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      {metric.title}
                    </span>
                    <div className="text-[hsl(0_0%_95%)] group-hover:scale-110 transition-transform">
                      {metric.icon}
                    </div>
                  </div>

                  <h3 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Outfit', fontWeight: 900, color: 'hsl(0 0% 95%)' }}>
                    {metric.value}
                  </h3>

                  <div className="flex items-center gap-2">
                    {metric.change >= 0 ? (
                      <span className="text-[hsl(220_90%_55%)] text-sm font-semibold">
                        ↑ {metric.change}%
                      </span>
                    ) : (
                      <span className="text-[hsl(0_65%_45%)] text-sm font-semibold">
                        ↓ {Math.abs(metric.change)}%
                      </span>
                    )}
                    <span className="text-[hsl(0_0%_70%)] text-xs">vs last week</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Aurora Background Effect */}
      <motion.div
        className="fixed inset-0 opacity-30 pointer-events-none -z-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(34, 220, 255, 0.1), transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Demo Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="p-6 rounded-xl backdrop-blur-sm border"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          borderColor: 'rgba(220, 100, 255, 0.3)',
          boxShadow: '0 0 60px rgba(220, 100, 255, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.05)',
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-[hsl(220_90%_55%)]" />
          <h3 className="text-xl font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
            Dashboard Premium Ativo
          </h3>
        </div>
        <p className="text-[hsl(0_0%_70%)] mb-4 text-sm leading-relaxed">
          Este painel apresenta um design profissional com modo escuro, glassmorphism líquido, métricas responsivas e gerenciamento de contas em tempo real. Construído com Next.js 14, Tailwind CSS e Framer Motion para animações suaves.
        </p>
        <ul className="space-y-2 text-sm text-[hsl(0_0%_70%)]">
          <li className="flex items-center gap-2">
            <span className="text-[hsl(220_90%_55%)]">▪</span>
            Métricas responsivas com indicadores de tendência
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[hsl(220_90%_55%)]">▪</span>
            Contas conectadas com funcionalidade de atualização
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[hsl(220_90%_55%)]">▪</span>
            Interface premium modo escuro com efeitos de vidro líquido
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[hsl(220_90%_55%)]">▪</span>
            Animações suaves e interações ao passar do mouse
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[hsl(220_90%_55%)]">▪</span>
            Pronto para integração com Google Ads &amp; Meta
          </li>
        </ul>
        <p className="text-xs text-[hsl(0_0%_60%)] mt-4 font-medium tracking-wide">
          PRÓXIMA FASE: Sincronização de Dados em Tempo Real
        </p>
      </motion.div>
    </DashboardLayout>
  )
}
