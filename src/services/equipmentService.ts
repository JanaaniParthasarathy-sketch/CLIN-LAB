
import {
  addDoc,
  collection,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase'

export type Equipment = {
  id: string
  name: string
  room: string
  status: string
}

export const subscribeToEquipment = (
  userId: string,
  callback: (equipment: Equipment[]) => void,
  onError: (error: Error) => void
) => {
  const equipmentRef = collection(db, 'users', userId, 'equipment')

  return onSnapshot(
    equipmentRef,
    (snapshot) => {
      const equipment = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data()
      })) as Equipment[]

      callback(equipment)
    },
    onError
  )
}

export const addEquipmentToFirestore = async (
  userId: string,
  equipment: Omit<Equipment, 'id'>
) => {
  const equipmentRef = collection(db, 'users', userId, 'equipment')

  await addDoc(equipmentRef, {
    ...equipment,
    createdAt: serverTimestamp()
  })
}
