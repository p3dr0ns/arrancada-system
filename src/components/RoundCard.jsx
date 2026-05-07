import React from 'react'
import { motion } from 'framer-motion'

export function RoundCard({ round, matches, onSelectMatch }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="card p-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Rodada {round.roundNumber}</h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium badge ${round.status === 'completed' ? 'badge-success' : 'badge-primary'}`}>
          {round.status === 'completed' ? '✓ Concluída' : 'Em Andamento'}
        </span>
      </div>

      <div className="space-y-3">
        {matches && matches.length > 0 ? (
          matches.map((match, index) => (
            <div
              key={match.id || index}
              onClick={() => onSelectMatch && onSelectMatch(match)}
              className="p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="font-medium">{match.pilot1?.name || 'Piloto 1'}</div>
              </div>

              <div className="px-4 py-2 bg-dark-900 rounded-lg text-center min-w-24">
                {match.result ? (
                  <div className="font-bold text-primary-300">
                    {match.result.winnerId === match.pilot1?.id ? match.pilot1?.name : match.pilot2?.name}
                  </div>
                ) : (
                  <div className="text-dark-400">VS</div>
                )}
              </div>

              <div className="flex-1 text-right">
                <div className="font-medium">{match.pilot2?.name || 'Piloto 2'}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-dark-400 py-4">Nenhum confronto gerado</div>
        )}
      </div>
    </motion.div>
  )
}

export function RoundCardSkeleton() {
  return (
    <div className="card p-6 space-y-4">
      <div className="skeleton h-6 w-1/3" />
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-12" />
        ))}
      </div>
    </div>
  )
}
