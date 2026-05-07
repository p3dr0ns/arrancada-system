import { useContext } from 'react'
import { ChampionshipContext } from '../contexts/ChampionshipContext'

export function useChampionship() {
  const context = useContext(ChampionshipContext)
  if (!context) {
    throw new Error('useChampionship must be used within ChampionshipProvider')
  }
  return context
}
