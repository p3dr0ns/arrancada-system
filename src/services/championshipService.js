import {
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs,
  addDoc,
  Timestamp,
  writeBatch,
  orderBy,
  limit,
} from 'firebase/firestore'
import { db } from '../firebase/config'

const CHAMPIONSHIPS_COLLECTION = 'championships'
const PILOTS_COLLECTION = 'pilots'
const ROUNDS_COLLECTION = 'rounds'
const MATCHES_COLLECTION = 'matches'
const SHARK_TANK_COLLECTION = 'sharkTank'
const HISTORY_COLLECTION = 'history'
const PERMISSIONS_COLLECTION = 'permissions'

// CAMPEONATOS

export async function createChampionship(champData) {
  try {
    const docRef = await addDoc(collection(db, CHAMPIONSHIPS_COLLECTION), {
      ...champData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      status: 'active',
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating championship:', error)
    throw error
  }
}

export async function getChampionship(id) {
  try {
    const docRef = doc(db, CHAMPIONSHIPS_COLLECTION, id)
    const docSnap = await getDoc(docRef)
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null
  } catch (error) {
    console.error('Error getting championship:', error)
    throw error
  }
}

export async function getUserChampionships(userId) {
  try {
    const q = query(
      collection(db, CHAMPIONSHIPS_COLLECTION),
      where('ownerId', '==', userId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting user championships:', error)
    throw error
  }
}

export async function updateChampionship(id, updates) {
  try {
    const docRef = doc(db, CHAMPIONSHIPS_COLLECTION, id)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error('Error updating championship:', error)
    throw error
  }
}

export async function deleteChampionship(id) {
  try {
    const batch = writeBatch(db)

    // Deletar campeonato
    const champRef = doc(db, CHAMPIONSHIPS_COLLECTION, id)
    batch.delete(champRef)

    // Deletar todos os pilotos
    const pilotsQ = query(collection(db, PILOTS_COLLECTION), where('championshipId', '==', id))
    const pilotsSnap = await getDocs(pilotsQ)
    pilotsSnap.docs.forEach((doc) => batch.delete(doc.ref))

    // Deletar todas as rodadas
    const roundsQ = query(collection(db, ROUNDS_COLLECTION), where('championshipId', '==', id))
    const roundsSnap = await getDocs(roundsQ)
    roundsSnap.docs.forEach((doc) => batch.delete(doc.ref))

    // Deletar todos os confrontos
    const matchesQ = query(collection(db, MATCHES_COLLECTION), where('championshipId', '==', id))
    const matchesSnap = await getDocs(matchesQ)
    matchesSnap.docs.forEach((doc) => batch.delete(doc.ref))

    // Deletar histórico
    const historyQ = query(collection(db, HISTORY_COLLECTION), where('championshipId', '==', id))
    const historySnap = await getDocs(historyQ)
    historySnap.docs.forEach((doc) => batch.delete(doc.ref))

    // Deletar Shark Tank
    const sharkQ = query(collection(db, SHARK_TANK_COLLECTION), where('championshipId', '==', id))
    const sharkSnap = await getDocs(sharkQ)
    sharkSnap.docs.forEach((doc) => batch.delete(doc.ref))

    // Deletar permissões
    const permQ = query(collection(db, PERMISSIONS_COLLECTION), where('championshipId', '==', id))
    const permSnap = await getDocs(permQ)
    permSnap.docs.forEach((doc) => batch.delete(doc.ref))

    await batch.commit()
  } catch (error) {
    console.error('Error deleting championship:', error)
    throw error
  }
}

// PILOTOS

export async function addPilot(pilotData) {
  try {
    const docRef = await addDoc(collection(db, PILOTS_COLLECTION), {
      ...pilotData,
      position: pilotData.position || 0,
      points: 0,
      wins: 0,
      losses: 0,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding pilot:', error)
    throw error
  }
}

export async function getChampionshipPilots(championshipId) {
  try {
    const q = query(collection(db, PILOTS_COLLECTION), where('championshipId', '==', championshipId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting pilots:', error)
    throw error
  }
}

export async function updatePilot(id, updates) {
  try {
    const docRef = doc(db, PILOTS_COLLECTION, id)
    await updateDoc(docRef, updates)
  } catch (error) {
    console.error('Error updating pilot:', error)
    throw error
  }
}

export async function deletePilot(id) {
  try {
    const docRef = doc(db, PILOTS_COLLECTION, id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting pilot:', error)
    throw error
  }
}

// RODADAS

export async function createRound(roundData) {
  try {
    const docRef = await addDoc(collection(db, ROUNDS_COLLECTION), {
      ...roundData,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating round:', error)
    throw error
  }
}

export async function getChampionshipRounds(championshipId) {
  try {
    const q = query(
      collection(db, ROUNDS_COLLECTION),
      where('championshipId', '==', championshipId),
      orderBy('roundNumber', 'asc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting rounds:', error)
    throw error
  }
}

export async function updateRound(id, updates) {
  try {
    const docRef = doc(db, ROUNDS_COLLECTION, id)
    await updateDoc(docRef, updates)
  } catch (error) {
    console.error('Error updating round:', error)
    throw error
  }
}

// CONFRONTOS

export async function createMatch(matchData) {
  try {
    const docRef = await addDoc(collection(db, MATCHES_COLLECTION), {
      ...matchData,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating match:', error)
    throw error
  }
}

export async function getRoundMatches(roundId) {
  try {
    const q = query(collection(db, MATCHES_COLLECTION), where('roundId', '==', roundId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting matches:', error)
    throw error
  }
}

export async function updateMatch(id, updates) {
  try {
    const docRef = doc(db, MATCHES_COLLECTION, id)
    await updateDoc(docRef, updates)
  } catch (error) {
    console.error('Error updating match:', error)
    throw error
  }
}

// SHARK TANK

export async function addSharkTankPilot(pilotData) {
  try {
    const docRef = await addDoc(collection(db, SHARK_TANK_COLLECTION), {
      ...pilotData,
      position: pilotData.position || 0,
      wins: 0,
      losses: 0,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding shark tank pilot:', error)
    throw error
  }
}

export async function getSharkTankPilots(championshipId) {
  try {
    const q = query(collection(db, SHARK_TANK_COLLECTION), where('championshipId', '==', championshipId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting shark tank pilots:', error)
    throw error
  }
}

export async function updateSharkTankPilot(id, updates) {
  try {
    const docRef = doc(db, SHARK_TANK_COLLECTION, id)
    await updateDoc(docRef, updates)
  } catch (error) {
    console.error('Error updating shark tank pilot:', error)
    throw error
  }
}

export async function deleteSharkTankPilot(id) {
  try {
    const docRef = doc(db, SHARK_TANK_COLLECTION, id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting shark tank pilot:', error)
    throw error
  }
}

// HISTÓRICO

export async function addHistory(historyData) {
  try {
    const docRef = await addDoc(collection(db, HISTORY_COLLECTION), {
      ...historyData,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error adding history:', error)
    throw error
  }
}

export async function getChampionshipHistory(championshipId) {
  try {
    const q = query(
      collection(db, HISTORY_COLLECTION),
      where('championshipId', '==', championshipId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting history:', error)
    throw error
  }
}

// PERMISSÕES

export async function setPermission(permissionData) {
  try {
    const docRef = await addDoc(collection(db, PERMISSIONS_COLLECTION), {
      ...permissionData,
      createdAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error setting permission:', error)
    throw error
  }
}

export async function getUserChampionshipPermission(userId, championshipId) {
  try {
    const q = query(
      collection(db, PERMISSIONS_COLLECTION),
      where('userId', '==', userId),
      where('championshipId', '==', championshipId)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.length > 0 ? querySnapshot.docs[0].data() : null
  } catch (error) {
    console.error('Error getting permission:', error)
    throw error
  }
}

export async function getChampionshipUsers(championshipId) {
  try {
    const q = query(collection(db, PERMISSIONS_COLLECTION), where('championshipId', '==', championshipId))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting championship users:', error)
    throw error
  }
}

export async function updatePermission(id, updates) {
  try {
    const docRef = doc(db, PERMISSIONS_COLLECTION, id)
    await updateDoc(docRef, updates)
  } catch (error) {
    console.error('Error updating permission:', error)
    throw error
  }
}

export async function deletePermission(id) {
  try {
    const docRef = doc(db, PERMISSIONS_COLLECTION, id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting permission:', error)
    throw error
  }
}
