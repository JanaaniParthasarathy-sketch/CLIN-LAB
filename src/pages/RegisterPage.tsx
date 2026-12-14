
import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '../firebase'
import { FlaskConical, User, Mail, Lock } from 'lucide-react'

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    try {
      setLoading(true)

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      await updateProfile(userCredential.user, {
        displayName: name
      })

      setSuccess('Administrator account created successfully!')
      setName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else if (err.code === 'auth/weak-password') {
        setError('Please choose a stronger password.')
      } else {
        setError('Registration failed. Please try again.')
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

          <p className="text-slate-400 mt-2">
            Administrator Registration
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">

          <div>
            <label className="text-sm text-slate-300">
              Administrator Name
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-2">
              <User size={18} className="text-slate-400" />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-300">
              Email Address
            </label>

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
            <label className="text-sm text-slate-300">
              Password
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-2">
              <Lock size={18} className="text-slate-400" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-300">
              Confirm Password
            </label>

            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-2">
              <Lock size={18} className="text-slate-400" />

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                className="w-full bg-transparent p-3 outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          {success && (
            <p className="text-green-400 text-sm">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold py-3 rounded-lg transition"
          >
            {loading ? 'Creating Account...' : 'Create Administrator Account'}
          </button>

        </form>

        <p className="text-center text-slate-500 text-xs mt-6">
          ClinLab Laboratory Management System
        </p>

      </div>
    </div>
  )
}

export default RegisterPage
