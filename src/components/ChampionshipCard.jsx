import React from 'react'
import { motion } from 'framer-motion'
import { Trash2, Users, Share2, Play } from 'lucide-react'

export function ChampionshipCard({ championship, onSelect, onDelete, onShare, isReadOnly = false }) {
  const pilotsCount = championship.pilotsCount || 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className="card p-6 cursor-pointer card-hover group"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary-300 transition-colors">{championship.name}</h3>
          <p className="text-sm text-dark-400 line-clamp-2">{championship.description}</p>
        </div>

        {/* Stats */}
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2 px-3 py-2 bg-dark-700 rounded-lg">
            <Users size={16} />
            <span>{pilotsCount} pilotos</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-dark-700 rounded-lg">
            <span>{championship.status === 'active' ? '🟢' : '🔴'}</span>
            <span className="capitalize">{championship.status}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
            }}
            className="flex-1 btn-primary flex items-center justify-center gap-2"
          >
            <Play size={16} />
            <span>Entrar</span>
          </button>

          {!isReadOnly && (
            <>
              {onShare && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onShare()
                  }}
                  className="btn-secondary p-3"
                  title="Compartilhar"
                >
                  <Share2 size={18} />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete()
                  }}
                  className="btn-danger p-3"
                  title="Deletar"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function ChampionshipCardSkeleton() {
  return (
    <div className="card p-6 space-y-4">
      <div className="space-y-2">
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-2/3" />
      </div>
      <div className="flex gap-4">
        <div className="skeleton h-10 flex-1" />
        <div className="skeleton h-10 w-10" />
      </div>
    </div>
  )
}
