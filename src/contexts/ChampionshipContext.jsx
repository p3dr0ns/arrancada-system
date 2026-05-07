import React, { createContext, useState, useCallback, useEffect } from 'react'

export const ChampionshipContext = createContext()

export function ChampionshipProvider({ children }) {
  const [currentChampionship, setCurrentChampionship] = useState(null)
  const [championships, setChampionships] = useState([])
  const [pilots, setPilots] = useState([])
  const [rounds, setRounds] = useState([])
  const [matches, setMatches] = useState([])
  const [sharkTank, setSharkTank] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const updateChampionship = useCallback((championship) => {
    setCurrentChampionship(championship)
  }, [])

  const addPilot = useCallback((pilot) => {
    setPilots((prev) => [...prev, pilot])
  }, [])

  const removePilot = useCallback((pilotId) => {
    setPilots((prev) => prev.filter((p) => p.id !== pilotId))
  }, [])

  const updatePilot = useCallback((pilotId, updates) => {
    setPilots((prev) =>
      prev.map((p) => (p.id === pilotId ? { ...p, ...updates } : p))
    )
  }, [])

  const movePilotUp = useCallback((pilotId) => {
    setPilots((prev) => {
      const index = prev.findIndex((p) => p.id === pilotId)
      if (index <= 0) return prev

      const newPilots = [...prev]
      ;[newPilots[index - 1], newPilots[index]] = [newPilots[index], newPilots[index - 1]]
      return newPilots
    })
  }, [])

  const movePilotDown = useCallback((pilotId) => {
    setPilots((prev) => {
      const index = prev.findIndex((p) => p.id === pilotId)
      if (index === -1 || index === prev.length - 1) return prev

      const newPilots = [...prev]
      ;[newPilots[index], newPilots[index + 1]] = [newPilots[index + 1], newPilots[index]]
      return newPilots
    })
  }, [])

  const addRound = useCallback((round) => {
    setRounds((prev) => [...prev, round])
  }, [])

  const addMatch = useCallback((match) => {
    setMatches((prev) => [...prev, match])
  }, [])

  const updateMatch = useCallback((matchId, result) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, ...result } : m))
    )
  }, [])

  const addSharkTankPilot = useCallback((pilot) => {
    setSharkTank((prev) => [...prev, pilot])
  }, [])

  const addHistory = useCallback((entry) => {
    setHistory((prev) => [...prev, { ...entry, timestamp: new Date() }])
  }, [])

  const clearContext = useCallback(() => {
    setCurrentChampionship(null)
    setChampionships([])
    setPilots([])
    setRounds([])
    setMatches([])
    setSharkTank([])
    setHistory([])
  }, [])

  const value = {
    currentChampionship,
    championships,
    pilots,
    rounds,
    matches,
    sharkTank,
    history,
    loading,
    error,
    updateChampionship,
    setChampionships,
    addPilot,
    removePilot,
    updatePilot,
    movePilotUp,
    movePilotDown,
    setPilots,
    addRound,
    setRounds,
    addMatch,
    updateMatch,
    setMatches,
    addSharkTankPilot,
    setSharkTank,
    addHistory,
    setHistory,
    clearContext,
  }

  return (
    <ChampionshipContext.Provider value={value}>{children}</ChampionshipContext.Provider>
  )
}
