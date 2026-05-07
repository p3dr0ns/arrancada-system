import React from 'react'
import { motion } from 'framer-motion'

export function PilotCard({ pilot, onSelect, selected = false, onMoveUp, onMoveDown, onRemove, isReadOnly = false }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
      className={`card p-4 cursor-pointer transition-all ${selected ? 'ring-2 ring-primary-500' : ''} ${isReadOnly ? '' : 'card-hover'}`}
      onClick={onSelect}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Position Badge */}
        <div className="flex-shrink-0 w-12 h-12 flex-center rounded-lg bg-gradient-accent text-white font-bold text-lg">
          #{pilot.position || 1}
        </div>

        {/* Pilot Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate">{pilot.name}</h3>
          <div className="flex gap-4 text-sm text-dark-400 mt-1">
            <span>🥇 {pilot.wins || 0}V</span>
            <span>🥉 {pilot.losses || 0}D</span>
            <span>⭐ {pilot.points || 0}pts</span>
          </div>
        </div>

        {/* Actions */}
        {!isReadOnly && (
          <div className="flex gap-2">
            {onMoveUp && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onMoveUp()
                }}
                className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                title="Subir"
              >
                ⬆️
              </button>
            )}
            {onMoveDown && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onMoveDown()
                }}
                className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                title="Descer"
              >
                ⬇️
              </button>
            )}
            {onRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onRemove()
                }}
                className="p-2 hover:bg-red-900 hover:text-red-300 rounded-lg transition-colors"
                title="Remover"
              >
                ✕
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function PilotCardSkeleton() {
  return (
    <div className="card p-4 space-y-3">
      <div className="skeleton h-12 w-12 rounded-lg" />
      <div className="skeleton h-6 w-3/4" />
      <div className="flex gap-4">
        <div className="skeleton h-4 w-12" />
        <div className="skeleton h-4 w-12" />
        <div className="skeleton h-4 w-12" />
      </div>
    </div>
  )
}
