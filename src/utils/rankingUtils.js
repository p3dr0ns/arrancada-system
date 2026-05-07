/**
 * Gera rodadas automáticas com base na quantidade de pilotos
 * Seguindo o padrão: Rodada 1-5 com Par x Ímpar alternado
 */
export function generateRounds(pilots) {
  if (!pilots || pilots.length < 2) {
    throw new Error('Mínimo de 2 pilotos necessários')
  }

  const rounds = []
  const numRounds = 5
  const matchesPerRound = Math.floor(pilots.length / 2)

  for (let roundNum = 1; roundNum <= numRounds; roundNum++) {
    const matches = []

    // Alterar padrão: Par x Ímpar ou Ímpar x Par
    const isEvenFirst = roundNum % 2 === 1

    const evenPilots = pilots.filter((_, idx) => (idx + 1) % 2 === 0)
    const oddPilots = pilots.filter((_, idx) => (idx + 1) % 2 !== 0)

    const [firstGroup, secondGroup] = isEvenFirst ? [evenPilots, oddPilots] : [oddPilots, evenPilots]

    for (let i = 0; i < Math.min(firstGroup.length, secondGroup.length); i++) {
      matches.push({
        pilot1: firstGroup[i],
        pilot2: secondGroup[i],
        roundNumber: roundNum,
      })
    }

    if (matches.length > 0) {
      rounds.push({
        roundNumber: roundNum,
        matches,
        status: 'pending',
        createdAt: new Date(),
      })
    }
  }

  return rounds
}

/**
 * Calcula o ranking automático baseado em pontos e vitórias
 */
export function calculateRanking(pilots) {
  if (!pilots || pilots.length === 0) {
    return []
  }

  return pilots
    .map((pilot, index) => ({
      ...pilot,
      position: index + 1,
    }))
    .sort((a, b) => {
      // Ordenar por pontos (descendente)
      if (b.points !== a.points) {
        return b.points - a.points
      }
      // Se empate, ordenar por vitórias (descendente)
      if (b.wins !== a.wins) {
        return b.wins - a.wins
      }
      // Se ainda empate, manter ordem original
      return a.position - b.position
    })
    .map((pilot, index) => ({
      ...pilot,
      position: index + 1,
    }))
}

/**
 * Move um piloto para cima na lista
 */
export function movePilotUp(pilots, pilotId) {
  const index = pilots.findIndex((p) => p.id === pilotId)
  if (index <= 0) return pilots

  const newPilots = [...pilots]
  ;[newPilots[index - 1], newPilots[index]] = [newPilots[index], newPilots[index - 1]]
  return newPilots.map((p, idx) => ({ ...p, position: idx + 1 }))
}

/**
 * Move um piloto para baixo na lista
 */
export function movePilotDown(pilots, pilotId) {
  const index = pilots.findIndex((p) => p.id === pilotId)
  if (index === -1 || index === pilots.length - 1) return pilots

  const newPilots = [...pilots]
  ;[newPilots[index], newPilots[index + 1]] = [newPilots[index + 1], newPilots[index]]
  return newPilots.map((p, idx) => ({ ...p, position: idx + 1 }))
}

/**
 * Atualiza o resultado de um confronto
 */
export function updateMatchResult(pilots, matchResult) {
  return pilots.map((pilot) => {
    if (pilot.id === matchResult.winnerId) {
      return {
        ...pilot,
        points: (pilot.points || 0) + matchResult.points,
        wins: (pilot.wins || 0) + 1,
      }
    } else if (pilot.id === matchResult.loserId) {
      return {
        ...pilot,
        losses: (pilot.losses || 0) + 1,
      }
    }
    return pilot
  })
}

/**
 * Valida permissão do usuário para editar campeonato
 */
export function hasEditPermission(permission) {
  return permission && (permission.role === 'owner' || permission.role === 'editor')
}

/**
 * Valida permissão de visualização
 */
export function hasViewPermission(permission) {
  return permission && (permission.role === 'owner' || permission.role === 'editor' || permission.role === 'viewer')
}

/**
 * Formata ranking para exibição
 */
export function formatRankingDisplay(pilots) {
  return pilots.map((pilot) => ({
    ...pilot,
    displayText: `#${pilot.position} - ${pilot.name}`,
    stats: `${pilot.wins}V - ${pilot.losses}D - ${pilot.points}pts`,
  }))
}
