
import {
  addDoc,
  collection,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase'

export type CBCResult = {
  name: string
  value: string
  unit: string
  range: string
}

export type Experiment = {
  id: string
  name: string
  researcher: string
  status: string
  sampleId?: string
  results?: CBCResult[]
}

export const subscribeToExperiments = (
  userId: string,
  callback: (experiments: Experiment[]) => void,
  onError: (error: Error) => void
) => {
  const experimentsRef = collection(
    db,
    'users',
    userId,
    'experiments'
  )

  return onSnapshot(
    experimentsRef,
    (snapshot) => {
      const experiments = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data()
      })) as Experiment[]

      callback(experiments)
    },
    onError
  )
}

export const addExperimentToFirestore = async (
  userId: string,
  experiment: Omit<Experiment, 'id'>
) => {
  const experimentsRef = collection(
    db,
    'users',
    userId,
    'experiments'
  )

  await addDoc(experimentsRef, {
    ...experiment,
    createdAt: serverTimestamp()
  })
}
