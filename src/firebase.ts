
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAZe6tz7JD7P58B2SSji9HDwu_h1Pk6Syc",
  authDomain: "clinlab-1ddb5.firebaseapp.com",
  projectId: "clinlab-1ddb5",
  storageBucket: "clinlab-1ddb5.firebasestorage.app",
  messagingSenderId: "229836565338",
  appId: "1:229836565338:web:094b32515b19fe70962163"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)

export default app
