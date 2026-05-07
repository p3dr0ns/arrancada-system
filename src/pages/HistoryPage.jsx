import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header, Loading, EmptyState } from '../components'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'

export function HistoryPage() {
  const { user } = useAuth()
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [user])

  const loadHistory = async () => {
    try {
      setLoading(true)
      // Implementar carregamento de histórico
      setHistory([])
    } catch (error) {
      toast.error('Erro ao carregar histórico')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Loading size="lg" text="Carregando histórico..." />
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-gradient-dark pb-8">
      <Header />

      <div className="container-max py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Histórico</h1>
          <p className="text-dark-400">Histórico de campeonatos e resultados</p>
        </motion.div>

        {history.length === 0 ? (
          <EmptyState title="Nenhum histórico" message="Você não tem histórico de campeonatos no momento" />
        ) : (
          <div className="space-y-4">
            {/* Lista de histórico */}
          </div>
        )}
      </div>
    </div>
  )
}
