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
} from 'firebase/firestore'
import { db } from '../firebase/config'

const USERS_COLLECTION = 'users'

export async function setUserProfile(userData) {
  try {
    const userRef = doc(db, USERS_COLLECTION, userData.uid)
    const userDoc = await getDoc(userRef)

    if (userDoc.exists()) {
      await updateDoc(userRef, {
        ...userData,
        updatedAt: Timestamp.now(),
      })
    } else {
      await setDoc(userRef, {
        ...userData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      })
    }
  } catch (error) {
    console.error('Error setting user profile:', error)
    throw error
  }
}

export async function getUserProfile(uid) {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid)
    const userDoc = await getDoc(userRef)
    return userDoc.exists() ? userDoc.data() : null
  } catch (error) {
    console.error('Error getting user profile:', error)
    throw error
  }
}

export async function updateUserProfile(uid, updates) {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid)
    await updateDoc(userRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error('Error updating user profile:', error)
    throw error
  }
}
