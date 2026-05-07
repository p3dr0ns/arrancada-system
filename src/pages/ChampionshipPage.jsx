import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, Zap } from 'lucide-react'
import { Header, PilotCard, RoundCard, Loading, Modal, Input, Button, EmptyState, ConfirmModal } from '../components'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import * as championshipService from '../services/championshipService'
import * as rankingUtils from '../utils/rankingUtils'
import toast from 'react-hot-toast'

export function ChampionshipPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [championship, setChampionship] = useState(null)
  const [pilots, setPilots] = useState([])
  const [rounds, setRounds] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddPilotModal, setShowAddPilotModal] = useState(false)
  const [activeTab, setActiveTab] = useState('pilots') // 'pilots' | 'rounds' | 'results'
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [showMatchModal, setShowMatchModal] = useState(false)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [permission, setPermission] = useState(null)

  const addPilotForm = useForm(
    {
      name: '',
    },
    async (values) => {
      try {
        const pilotId = await championshipService.addPilot({
          championshipId: id,
          ...values,
          position: pilots.length + 1,
        })
        toast.success('Piloto adicionado!')
        setShowAddPilotModal(false)
        addPilotForm.resetForm()
        loadChampionship()
      } catch (error) {
        toast.error('Erro ao adicionar piloto')
      }
    }
  )

  const loadChampionship = async () => {
    try {
      setLoading(true)
      const champ = await championshipService.getChampionship(id)
      const pilotsList = await championshipService.getChampionshipPilots(id)
      const roundsList = await championshipService.getChampionshipRounds(id)
      const perm = await championshipService.getUserChampionshipPermission(user.uid, id)

      setChampionship(champ)
      setPilots(rankingUtils.calculateRanking(pilotsList))
      setRounds(roundsList)
      setPermission(perm)
    } catch (error) {
      toast.error('Erro ao carregar campeonato')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      loadChampionship()
    }
  }, [user, id])

  const handleGenerateRounds = async () => {
    try {
      if (pilots.length < 2) {
        toast.error('Mínimo de 2 pilotos necessários')
        return
      }

      const generatedRounds = rankingUtils.generateRounds(pilots)

      for (const round of generatedRounds) {
        const roundId = await championshipService.createRound({
          championshipId: id,
          roundNumber: round.roundNumber,
          status: 'pending',
        })

        for (const match of round.matches) {
          await championshipService.createMatch({
            championshipId: id,
            roundId,
            pilot1Id: match.pilot1.id,
            pilot2Id: match.pilot2.id,
            pilot1: match.pilot1,
            pilot2: match.pilot2,
            status: 'pending',
          })
        }
      }

      toast.success('Rodadas geradas com sucesso!')
      loadChampionship()
    } catch (error) {
      toast.error('Erro ao gerar rodadas')
    }
  }

  const handleDeletePilot = async (pilotId) => {
    try {
      await championshipService.deletePilot(pilotId)
      toast.success('Piloto removido!')
      loadChampionship()
    } catch (error) {
      toast.error('Erro ao remover piloto')
    }
  }

  const handleMovePilotUp = async (pilotId) => {
    const newPilots = rankingUtils.movePilotUp(pilots, pilotId)
    setPilots(newPilots)

    // Atualizar no Firebase
    for (const pilot of newPilots) {
      await championshipService.updatePilot(pilot.id, { position: pilot.position })
    }
  }

  const handleMovePilotDown = async (pilotId) => {
    const newPilots = rankingUtils.movePilotDown(pilots, pilotId)
    setPilots(newPilots)

    // Atualizar no Firebase
    for (const pilot of newPilots) {
      await championshipService.updatePilot(pilot.id, { position: pilot.position })
    }
  }

  const canEdit = rankingUtils.hasEditPermission(permission)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Loading size="lg" text="Carregando campeonato..." />
      </div>
    )
  }

  if (!championship) {
    return (
      <div className="min-h-screen bg-gradient-dark">
        <Header />
        <div className="container-max pt-24">
          <EmptyState
            title="Campeonato não encontrado"
            message="O campeonato que você procura não existe ou foi deletado."
            action={
              <button onClick={() => navigate('/dashboard')} className="btn-primary">
                Voltar ao Dashboard
              </button>
            }
          />
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-gradient-dark pb-8">
      <Header />

      <div className="container-max py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-primary-300 hover:text-primary-200 mb-4"
          >
            <ArrowLeft size={20} />
            <span>Voltar</span>
          </button>
          <h1 className="text-4xl font-bold mb-2">{championship.name}</h1>
          <p className="text-dark-400">{championship.description}</p>
          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="badge badge-primary">{pilots.length} pilotos</span>
            <span className="badge badge-accent">{rounds.length} rodadas</span>
            <span className={rankingUtils.hasViewPermission(permission) ? 'text-green-400' : 'text-red-400'}>
              {permission?.role || 'viewer'}
            </span>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-dark-700 mb-8 overflow-x-auto">
          {['pilots', 'rounds', 'results', 'sharktank'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap capitalize ${
                activeTab === tab ? 'border-primary-500 text-primary-300' : 'border-transparent text-dark-400'
              }`}
            >
              {tab === 'pilots' && '👥 Pilotos'}
              {tab === 'rounds' && '🏁 Rodadas'}
              {tab === 'results' && '🥇 Resultados'}
              {tab === 'sharktank' && '🦈 Shark Tank'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Pilotos Tab */}
          {activeTab === 'pilots' && (
            <motion.div
              key="pilots"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {canEdit && (
                <button
                  onClick={() => setShowAddPilotModal(true)}
                  className="btn-primary flex items-center justify-center gap-2 w-full"
                >
                  <Plus size={20} />
                  <span>Adicionar Piloto</span>
                </button>
              )}

              {pilots.length > 0 ? (
                <div className="space-y-3">
                  {pilots.map((pilot) => (
                    <PilotCard
                      key={pilot.id}
                      pilot={pilot}
                      onSelect={() => {}}
                      onMoveUp={canEdit ? () => handleMovePilotUp(pilot.id) : null}
                      onMoveDown={canEdit ? () => handleMovePilotDown(pilot.id) : null}
                      onRemove={canEdit ? () => handleDeletePilot(pilot.id) : null}
                      isReadOnly={!canEdit}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Nenhum piloto adicionado"
                  message="Adicione pilotos para começar a competição"
                  action={
                    canEdit && (
                      <button
                        onClick={() => setShowAddPilotModal(true)}
                        className="btn-primary"
                      >
                        Adicionar Piloto
                      </button>
                    )
                  }
                />
              )}
            </motion.div>
          )}

          {/* Rodadas Tab */}
          {activeTab === 'rounds' && (
            <motion.div
              key="rounds"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {canEdit && (
                <button
                  onClick={handleGenerateRounds}
                  className="btn-primary flex items-center justify-center gap-2 w-full"
                >
                  <Zap size={20} />
                  <span>Gerar Rodadas</span>
                </button>
              )}

              {rounds.length > 0 ? (
                <div className="space-y-4">
                  {rounds.map((round) => (
                    <RoundCard
                      key={round.id}
                      round={round}
                      matches={[]}
                      onSelectMatch={() => {}}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Nenhuma rodada gerada"
                  message="Gere rodadas automaticamente com base nos pilotos"
                />
              )}
            </motion.div>
          )}

          {/* Results Tab */}
          {activeTab === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <EmptyState title="Resultados" message="Selecione uma rodada para registrar resultados" />
            </motion.div>
          )}

          {/* Shark Tank Tab */}
          {activeTab === 'sharktank' && (
            <motion.div
              key="sharktank"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <EmptyState title="Shark Tank" message="Sistema secundário de desafios" />
            </motion.div>
          )}
        </div>
      </div>

      {/* Add Pilot Modal */}
      <Modal isOpen={showAddPilotModal} title="Adicionar Piloto" onClose={() => setShowAddPilotModal(false)}>
        <form onSubmit={addPilotForm.handleSubmit} className="space-y-4">
          <Input
            label="Nome do Piloto"
            type="text"
            name="name"
            placeholder="Ex: João Silva"
            value={addPilotForm.values.name}
            onChange={addPilotForm.handleChange}
          />
          <div className="flex gap-3">
            <button type="button" onClick={() => setShowAddPilotModal(false)} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" className="btn-primary flex-1">
              Adicionar
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
