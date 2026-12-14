
import { useState } from 'react'

function SettingsPage() {
  const [name, setName] = useState('Lab Administrator')
  const [labName, setLabName] = useState('ClinLab Research Center')
  const [email, setEmail] = useState('admin@clinlab.com')
  const [notifications, setNotifications] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-slate-400">
          Manage your profile and laboratory preferences.
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-5 text-xl font-semibold">Profile Information</h2>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Administrator Name
              </label>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setSaved(false)
                }}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setSaved(false)
                }}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-5 text-xl font-semibold">Laboratory Information</h2>

          <label className="mb-2 block text-sm text-slate-400">
            Laboratory Name
          </label>
          <input
            value={labName}
            onChange={(e) => {
              setLabName(e.target.value)
              setSaved(false)
            }}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-4 text-xl font-semibold">Notifications</h2>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="mt-1 text-sm text-slate-400">
                Receive updates about experiments and reports.
              </p>
            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => {
                setNotifications(e.target.checked)
                setSaved(false)
              }}
              className="h-5 w-5 accent-cyan-500"
            />
          </label>
        </section>

        <button
          onClick={handleSave}
          className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white hover:bg-cyan-600"
        >
          Save Settings
        </button>

        {saved && (
          <p className="text-sm font-medium text-emerald-400">
            Settings saved successfully!
          </p>
        )}
      </div>
    </div>
  )
}

export default SettingsPage
