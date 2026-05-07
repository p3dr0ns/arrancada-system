import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useChampionship } from '../hooks/useChampionship'
import { Header, ChampionshipCard, ChampionshipCardSkeleton, EmptyState, Modal, Input, Textarea, Button } from '../components'
import * as championshipService from '../services/championshipService'
import { useForm } from '../hooks/useForm'
import toast from 'react-hot-toast'

export function DashboardPage() {
  const { user } = useAuth()
  const { championships, setChampionships } = useChampionship()
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const createForm = useForm(
    {
      name: '',
      description: '',
    },
    async (values) => {
      try {
        const champId = await championshipService.createChampionship({
          ownerId: user.uid,
          ...values,
          pilotsCount: 0,
        })

        // Criar permissão de owner
        await championshipService.setPermission({
          userId: user.uid,
          championshipId: champId,
          role: 'owner',
          userName: user.displayName,
          userEmail: user.email,
        })

        toast.success('Campeonato criado com sucesso!')
        setShowCreateModal(false)
        createForm.resetForm()
        loadChampionships()
      } catch (error) {
        toast.error('Erro ao criar campeonato: ' + error.message)
      }
    }
  )

  const loadChampionships = async () => {
    try {
      setLoading(true)
      const data = await championshipService.getUserChampionships(user.uid)
      setChampionships(data)
    } catch (error) {
      toast.error('Erro ao carregar campeonatos')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      loadChampionships()
    }
  }, [user])

  const filteredChampionships = championships.filter((champ) =>
    champ.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDeleteChampionship = async (id) => {
    try {
      await championshipService.deleteChampionship(id)
      toast.success('Campeonato deletado!')
      loadChampionships()
    } catch (error) {
      toast.error('Erro ao deletar campeonato')
    }
  }

  return (
    <div className="pt-16 min-h-screen bg-gradient-dark pb-8">
      <Header />

      <div className="container-max py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-dark-400">Gerenciar seus campeonatos de arrancada</p>
        </motion.div>

        {/* Search and Create */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-500" size={20} />
            <input
              type="text"
              placeholder="Buscar campeonatos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 w-full"
            />
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Plus size={20} />
            <span>Novo Campeonato</span>
          </button>
        </div>

        {/* Campeonatos Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <ChampionshipCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredChampionships.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredChampionships.map((championship) => (
              <ChampionshipCard
                key={championship.id}
                championship={championship}
                onSelect={() => {
                  window.location.href = `/championship/${championship.id}`
                }}
                onDelete={() => handleDeleteChampionship(championship.id)}
                onShare={() => {
                  // Implementar compartilhamento
                }}
              />
            ))}
          </motion.div>
        ) : (
          <EmptyState
            title="Nenhum campeonato encontrado"
            message={searchQuery ? 'Tente uma busca diferente' : 'Crie seu primeiro campeonato!'}
            action={
              !searchQuery && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Plus size={20} />
                  <span>Criar Campeonato</span>
                </button>
              )
            }
          />
        )}
      </div>

      {/* Create Modal */}
      <Modal isOpen={showCreateModal} title="Criar Novo Campeonato" onClose={() => setShowCreateModal(false)}>
        <form onSubmit={createForm.handleSubmit} className="space-y-4">
          <Input
            label="Nome do Campeonato"
            type="text"
            name="name"
            placeholder="Ex: Campeonato de Maio 2024"
            value={createForm.values.name}
            onChange={createForm.handleChange}
          />
          <Textarea
            label="Descrição"
            name="description"
            placeholder="Descrição do campeonato..."
            rows="4"
            value={createForm.values.description}
            onChange={createForm.handleChange}
          />
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={() => setShowCreateModal(false)}
              variant="secondary"
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              isLoading={createForm.isSubmitting}
              className="flex-1"
            >
              Criar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
