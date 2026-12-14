
import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from './firebase'

import DashboardLayout from './layouts/DashboardLayout'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [showRegister, setShowRegister] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setCheckingAuth(false)
    })

    return () => unsubscribe()
  }, [])

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-cyan-400">
        Checking authentication...
      </div>
    )
  }

  if (user) {
    return <DashboardLayout />
  }

  if (showRegister) {
    return (
      <RegisterPage
        onGoToLogin={() => setShowRegister(false)}
      />
    )
  }

  return (
    <LoginPage
      onGoToRegister={() => setShowRegister(true)}
    />
  )
}

export default App
