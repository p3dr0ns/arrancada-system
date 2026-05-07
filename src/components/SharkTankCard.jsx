import React from 'react'
import { motion } from 'framer-motion'

export function SharkTankCard({ pilot, onChallenge, onRemove, isReadOnly = false }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
      className="card p-4 card-hover"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Position Badge */}
        <div className="flex-shrink-0 w-12 h-12 flex-center rounded-lg bg-gradient-accent text-white font-bold text-lg">
          🦈
        </div>

        {/* Pilot Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate">{pilot.name}</h3>
          <div className="flex gap-4 text-sm text-dark-400 mt-1">
            <span>🥇 {pilot.wins || 0}V</span>
            <span>🥉 {pilot.losses || 0}D</span>
            <span>📈 Position: {pilot.position || 0}</span>
          </div>
        </div>

        {/* Actions */}
        {!isReadOnly && (
          <div className="flex gap-2">
            {onChallenge && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onChallenge()
                }}
                className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
                title="Desafiar"
              >
                ⚡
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

export function SharkTankCardSkeleton() {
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
