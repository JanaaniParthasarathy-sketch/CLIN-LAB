
import { useState, type FormEvent } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { FlaskConical, Mail, Lock } from 'lucide-react'

interface LoginPageProps {
  onGoToRegister: () => void
}

function LoginPage({ onGoToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    try {
      setLoading(true)
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      const code = (err as { code?: string }).code

      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/user-not-found' ||
        code === 'auth/wrong-password'
      ) {
        setError('Invalid email or password.')
      } else {
        setError('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

        <div className="flex flex-col items-center mb-8">
          <div className="bg-cyan-500/10 p-4 rounded-2xl mb-4">
            <FlaskConical size={36} className="text-cyan-400" />
          </div>

          <h1 className="text-3xl font-bold">ClinLab</h1>
          <p className="text-slate-400 mt-2">Administrator Login</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm text-slate-300">Email Address</label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-2">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-300">Password</label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-2">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Signing In...' : 'Login to ClinLab'}
          </button>
        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onGoToRegister}
            className="text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            Register
          </button>
        </p>

        <p className="text-center text-slate-500 text-xs mt-5">
          ClinLab Laboratory Management System
        </p>
      </div>
    </div>
  )
}

export default LoginPage
