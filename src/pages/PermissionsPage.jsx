import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header, Loading, EmptyState } from '../components'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'

export function PermissionsPage() {
  const { user } = useAuth()
  const [permissions, setPermissions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPermissions()
  }, [user])

  const loadPermissions = async () => {
    try {
      setLoading(true)
      // Implementar carregamento de permissões
      setPermissions([])
    } catch (error) {
      toast.error('Erro ao carregar permissões')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Loading size="lg" text="Carregando permissões..." />
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-gradient-dark pb-8">
      <Header />

      <div className="container-max py-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Permissões</h1>
          <p className="text-dark-400">Gerenciar permissões de acesso aos campeonatos</p>
        </motion.div>

        {permissions.length === 0 ? (
          <EmptyState
            title="Nenhuma permissão"
            message="Você não tem acesso a nenhum campeonato compartilhado no momento"
          />
        ) : (
          <div className="space-y-4">
            {/* Lista de permissões */}
          </div>
        )}
      </div>
    </div>
  )
}
