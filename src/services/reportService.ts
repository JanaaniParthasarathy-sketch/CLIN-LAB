
import {
  addDoc,
  collection,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase'

export type Report = {
  id: string
  title: string
  experiment: string
  date: string
  status: string
}

export const subscribeToReports = (
  userId: string,
  callback: (reports: Report[]) => void,
  onError: (error: Error) => void
) => {
  const reportsRef = collection(
    db,
    'users',
    userId,
    'reports'
  )

  return onSnapshot(
    reportsRef,
    (snapshot) => {
      const reports = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data()
      })) as Report[]

      callback(reports)
    },
    onError
  )
}

export const addReportToFirestore = async (
  userId: string,
  report: Omit<Report, 'id'>
) => {
  const reportsRef = collection(
    db,
    'users',
    userId,
    'reports'
  )

  await addDoc(reportsRef, {
    ...report,
    createdAt: serverTimestamp()
  })
}
