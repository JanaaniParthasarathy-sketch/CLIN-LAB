
import { useEffect, useRef, useState } from 'react'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import SettingsPage from '../pages/SettingsPage'
import VirtualLabPage from '../pages/VirtualLabPage'
import MicroscopePage from '../pages/MicroscopePage'

import {
  subscribeToEquipment,
  addEquipmentToFirestore,
  type Equipment
} from '../services/equipmentService'

import {
  subscribeToExperiments,
  addExperimentToFirestore,
  type Experiment
} from '../services/experimentService'

import {
  subscribeToReports,
  addReportToFirestore,
  type Report
} from '../services/reportService'

function DashboardLayout() {
  const [activePage, setActivePage] = useState('Dashboard')

  // Equipment state
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loadingEquipment, setLoadingEquipment] = useState(true)
  const [equipmentError, setEquipmentError] = useState('')
  const equipmentSeeded = useRef(false)

  // Experiment state
  const [experiments, setExperiments] = useState<Experiment[]>([])
  const [loadingExperiments, setLoadingExperiments] = useState(true)
  const [experimentError, setExperimentError] = useState('')
  const experimentsSeeded = useRef(false)
  const [selectedExperimentId, setSelectedExperimentId] = useState<string | null>(null)

  // Report state
  const [reports, setReports] = useState<Report[]>([])
  const [loadingReports, setLoadingReports] = useState(true)
  const [reportError, setReportError] = useState('')
  const [generatingReport, setGeneratingReport] = useState(false)

  // Equipment form state
  const [equipmentName, setEquipmentName] = useState('')
  const [equipmentRoom, setEquipmentRoom] = useState('')
  const [equipmentStatus, setEquipmentStatus] = useState('Available')

  // Experiment form state
  const [experimentName, setExperimentName] = useState('')
  const [researcherName, setResearcherName] = useState('')
  const [experimentStatus, setExperimentStatus] = useState('Pending')

  const [searchTerm, setSearchTerm] = useState('')

  // Load equipment, experiments and reports from Firestore
  useEffect(() => {
    const user = auth.currentUser

    if (!user) {
      setLoadingEquipment(false)
      setLoadingExperiments(false)
      setLoadingReports(false)
      return
    }

    // Equipment subscription
    const unsubscribeEquipment = subscribeToEquipment(
      user.uid,
      (equipmentData) => {
        setEquipment(equipmentData)
        setLoadingEquipment(false)
        setEquipmentError('')

        if (equipmentData.length === 0 && !equipmentSeeded.current) {
          equipmentSeeded.current = true

          const initialEquipment = [
            { name: 'Digital Microscope', room: 'Lab Room 01', status: 'Available' },
            { name: 'Centrifuge Machine', room: 'Lab Room 02', status: 'In Use' },
            { name: 'pH Meter', room: 'Lab Room 01', status: 'Available' },
            { name: 'Spectrophotometer', room: 'Lab Room 03', status: 'Maintenance' }
          ]

          Promise.all(
            initialEquipment.map((item) =>
              addEquipmentToFirestore(user.uid, item)
            )
          ).catch((error) => {
            console.error('Error adding sample equipment:', error)
            setEquipmentError('Could not add sample equipment.')
          })
        }
      },
      (error) => {
        console.error('Equipment loading error:', error)
        setEquipmentError('Could not load equipment. Check your connection and Firestore rules.')
        setLoadingEquipment(false)
      }
    )

    // Experiment subscription
    const unsubscribeExperiments = subscribeToExperiments(
      user.uid,
      (experimentData) => {
        setExperiments(experimentData)
        setLoadingExperiments(false)
        setExperimentError('')

        if (experimentData.length === 0 && !experimentsSeeded.current) {
          experimentsSeeded.current = true

          const initialExperiments = [
            {
              name: 'Blood Sample Analysis',
              researcher: 'Dr. Kumar',
              status: 'Completed'
            },
            {
              name: 'Water Quality Testing',
              researcher: 'Dr. Priya',
              status: 'In Progress'
            },
            {
              name: 'Chemical Composition Study',
              researcher: 'Dr. Arun',
              status: 'Pending'
            }
          ]

          Promise.all(
            initialExperiments.map((item) =>
              addExperimentToFirestore(user.uid, item)
            )
          ).catch((error) => {
            console.error('Error adding sample experiments:', error)
            setExperimentError('Could not add sample experiments.')
          })
        }
      },
      (error) => {
        console.error('Experiment loading error:', error)
        setExperimentError('Could not load experiments. Check your connection and Firestore rules.')
        setLoadingExperiments(false)
      }
    )

    // Reports subscription
    const unsubscribeReports = subscribeToReports(
      user.uid,
      (reportData) => {
        setReports(reportData)
        setLoadingReports(false)
        setReportError('')
      },
      (error) => {
        console.error('Report loading error:', error)
        setReportError('Could not load reports. Check your connection and Firestore rules.')
        setLoadingReports(false)
      }
    )

    return () => {
      unsubscribeEquipment()
      unsubscribeExperiments()
      unsubscribeReports()
    }
  }, [])

  // Add equipment
  const handleAddEquipment = async () => {
    const user = auth.currentUser

    if (!user) {
      setEquipmentError('Please log in before adding equipment.')
      return
    }

    if (!equipmentName.trim() || !equipmentRoom.trim()) {
      alert('Please enter the equipment name and room.')
      return
    }

    try {
      await addEquipmentToFirestore(user.uid, {
        name: equipmentName.trim(),
        room: equipmentRoom.trim(),
        status: equipmentStatus
      })

      setEquipmentName('')
      setEquipmentRoom('')
      setEquipmentStatus('Available')
      setEquipmentError('')
    } catch (error) {
      console.error('Error adding equipment:', error)
      setEquipmentError('Unable to add equipment. Please try again.')
    }
  }

  // Add experiment
  const handleAddExperiment = async () => {
    const user = auth.currentUser

    if (!user) {
      setExperimentError('Please log in before adding experiments.')
      return
    }

    if (!experimentName.trim() || !researcherName.trim()) {
      alert('Please enter the experiment and researcher name.')
      return
    }

    try {
      await addExperimentToFirestore(user.uid, {
        name: experimentName.trim(),
        researcher: researcherName.trim(),
        status: experimentStatus
      })

      setExperimentName('')
      setResearcherName('')
      setExperimentStatus('Pending')
      setExperimentError('')
    } catch (error) {
      console.error('Error adding experiment:', error)
      setExperimentError('Unable to add experiment. Please try again.')
    }
  }

  // Generate and save report
  const handleGenerateReport = async () => {
    const user = auth.currentUser

    if (!user) {
      setReportError('Please log in before generating reports.')
      return
    }

    setGeneratingReport(true)
    setReportError('')

    try {
      const reportNumber = reports.length + 1

      await addReportToFirestore(user.uid, {
        title: `Lab Report ${reportNumber}`,
        experiment: 'Laboratory Summary',
        date: new Date().toISOString().slice(0, 10),
        status: 'Generated'
      })
    } catch (error) {
      console.error('Error generating report:', error)
      setReportError('Unable to generate report. Please try again.')
    } finally {
      setGeneratingReport(false)
    }
  }

  // Download report
  const handleDownloadReport = (report: Report) => {
    const content = `
ClinLab - Laboratory Report

Report Name: ${report.title}
Experiment: ${report.experiment}
Date: ${report.date}
Status: ${report.status}

Total Equipment: ${equipment.length}
Total Experiments: ${experiments.length}

Equipment Details:
${equipment.map((item) => `${item.name} - ${item.room} - ${item.status}`).join('\n')}

Experiment Details:
${experiments.map((item) => `${item.name} - ${item.researcher} - ${item.status}`).join('\n')}

Note: This report contains laboratory management records.
`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = `${report.title.replace(/\s+/g, '_')}.txt`
    link.click()

    URL.revokeObjectURL(url)
  }

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Logout error:', error)
      alert('Unable to log out. Please try again.')
    }
  }

  // Search filters
  const filteredEquipment = equipment.filter((item) =>
    `${item.name} ${item.room} ${item.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  const filteredExperiments = experiments.filter((item) =>
    `${item.name} ${item.researcher} ${item.status} ${item.sampleId || ''}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  const filteredReports = reports.filter((item) =>
    `${item.title} ${item.experiment} ${item.date} ${item.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  // Sidebar menu
  const menuItems = [
    'Dashboard',
    'Laboratory',
    'Experiments',
    'Virtual Lab',
    'Microscope',
    'Reports',
    'Settings'
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-cyan-400">ClinLab</h1>
          <p className="text-slate-400 text-sm mt-1">
            Laboratory Management
          </p>
        </div>

        <nav className="space-y-2 flex-1">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActivePage(item)
                setSearchTerm('')
              }}
              className={`w-full text-left px-4 py-3 rounded-xl transition ${
                activePage === item
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">

        {/* Dashboard */}
        {activePage === 'Dashboard' && (
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold">Dashboard</h2>
              <p className="text-slate-400 mt-2">
                Welcome to your ClinLab workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-slate-400">Total Equipment</p>
                <h3 className="text-4xl font-bold text-cyan-400 mt-3">
                  {equipment.length}
                </h3>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-slate-400">Total Experiments</p>
                <h3 className="text-4xl font-bold text-purple-400 mt-3">
                  {experiments.length}
                </h3>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-slate-400">Total Reports</p>
                <h3 className="text-4xl font-bold text-green-400 mt-3">
                  {reports.length}
                </h3>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4 text-slate-300">
                <p>• ClinLab dashboard is ready.</p>
                <p>• Equipment records are connected to Firestore.</p>
                <p>• {experiments.length} experiments are currently listed.</p>
                <p>• {reports.length} reports are currently available.</p>
              </div>
            </div>
          </div>
        )}

        {/* Laboratory */}
        {activePage === 'Laboratory' && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Laboratory Equipment</h2>
            <p className="text-slate-400 mb-8">
              Manage your laboratory equipment inventory.
            </p>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl mb-8">
              <h3 className="text-xl font-semibold mb-5">Add Equipment</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  value={equipmentName}
                  onChange={(event) => setEquipmentName(event.target.value)}
                  placeholder="Equipment name"
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
                />

                <input
                  value={equipmentRoom}
                  onChange={(event) => setEquipmentRoom(event.target.value)}
                  placeholder="Room"
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
                />

                <select
                  value={equipmentStatus}
                  onChange={(event) => setEquipmentStatus(event.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none"
                >
                  <option>Available</option>
                  <option>In Use</option>
                  <option>Maintenance</option>
                </select>

                <button
                  onClick={handleAddEquipment}
                  className="bg-cyan-500 text-slate-950 font-semibold rounded-xl px-4 py-3 hover:bg-cyan-400"
                >
                  + Add Equipment
                </button>
              </div>
            </div>

            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search equipment..."
              className="w-full md:w-80 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 mb-6 outline-none focus:border-cyan-400"
            />

            {equipmentError && (
              <p className="text-red-400 mb-4">{equipmentError}</p>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              {loadingEquipment ? (
                <p className="p-6 text-slate-400">Loading equipment...</p>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-slate-800 text-slate-300">
                    <tr>
                      <th className="p-4">Equipment ID</th>
                      <th className="p-4">Equipment Name</th>
                      <th className="p-4">Room</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredEquipment.map((item) => (
                      <tr key={item.id} className="border-t border-slate-800">
                        <td className="p-4 text-cyan-400">
                          {item.id.slice(0, 8)}
                        </td>
                        <td className="p-4">{item.name}</td>
                        <td className="p-4 text-slate-400">{item.room}</td>
                        <td className="p-4">
                          <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {filteredEquipment.length === 0 && (
                      <tr>
                        <td colSpan={4} className="p-6 text-center text-slate-400">
                          No equipment found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Experiments */}
        {activePage === 'Experiments' && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Experiments</h2>
            <p className="text-slate-400 mb-8">
              Manage and monitor laboratory experiments.
            </p>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl mb-8">
              <h3 className="text-xl font-semibold mb-5">Add Experiment</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  value={experimentName}
                  onChange={(event) => setExperimentName(event.target.value)}
                  placeholder="Experiment name"
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none"
                />

                <input
                  value={researcherName}
                  onChange={(event) => setResearcherName(event.target.value)}
                  placeholder="Researcher name"
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none"
                />

                <select
                  value={experimentStatus}
                  onChange={(event) => setExperimentStatus(event.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none"
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  onClick={handleAddExperiment}
                  className="bg-cyan-500 text-slate-950 font-semibold rounded-xl px-4 py-3 hover:bg-cyan-400"
                >
                  + Add Experiment
                </button>
              </div>
            </div>

            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search experiments..."
              className="w-full md:w-80 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 mb-6 outline-none"
            />

            {experimentError && (
              <p className="text-red-400 mb-4">{experimentError}</p>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              {loadingExperiments ? (
                <p className="p-6 text-slate-400">Loading experiments...</p>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-slate-800 text-slate-300">
                    <tr>
                      <th className="p-4">Experiment</th>
                      <th className="p-4">Researcher</th>
                      <th className="p-4">Sample ID</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredExperiments.map((item) => (
                      <>
                        <tr key={item.id} className="border-t border-slate-800">
                          <td className="p-4">{item.name}</td>
                          <td className="p-4 text-slate-400">{item.researcher}</td>
                          <td className="p-4 text-cyan-400">
                            {item.sampleId || '—'}
                          </td>
                          <td className="p-4 text-cyan-400">{item.status}</td>
                          <td className="p-4">
                            <button
                              onClick={() =>
                                setSelectedExperimentId(
                                  selectedExperimentId === item.id ? null : item.id
                                )
                              }
                              className="text-cyan-400 hover:text-cyan-300 font-medium"
                            >
                              {selectedExperimentId === item.id
                                ? 'Hide Results'
                                : 'View Results'}
                            </button>
                          </td>
                        </tr>

                        {selectedExperimentId === item.id && (
                          <tr key={`${item.id}-details`} className="border-t border-slate-800">
                            <td colSpan={5} className="p-6 bg-slate-950/70">
                              <h3 className="text-lg font-semibold text-cyan-400 mb-4">
                                {item.name} — Experiment Details
                              </h3>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                                <div className="bg-slate-900 p-4 rounded-xl">
                                  <p className="text-slate-400 text-sm">Researcher</p>
                                  <p className="font-medium mt-1">{item.researcher}</p>
                                </div>

                                <div className="bg-slate-900 p-4 rounded-xl">
                                  <p className="text-slate-400 text-sm">Sample ID</p>
                                  <p className="font-medium mt-1">
                                    {item.sampleId || 'Not available for this experiment'}
                                  </p>
                                </div>
                              </div>

                              {item.results && item.results.length > 0 ? (
                                <div>
                                  <h4 className="font-semibold mb-3">
                                    CBC Test Results
                                  </h4>

                                  <div className="overflow-x-auto rounded-xl border border-slate-800">
                                    <table className="w-full text-left">
                                      <thead className="bg-slate-800 text-slate-300">
                                        <tr>
                                          <th className="p-3">Parameter</th>
                                          <th className="p-3">Result</th>
                                          <th className="p-3">Unit</th>
                                          <th className="p-3">Illustrative Reference Range</th>
                                        </tr>
                                      </thead>

                                      <tbody>
                                        {item.results.map((result, index) => (
                                          <tr
                                            key={`${item.id}-result-${index}`}
                                            className="border-t border-slate-800"
                                          >
                                            <td className="p-3">{result.name}</td>
                                            <td className="p-3 text-cyan-400 font-semibold">
                                              {result.value}
                                            </td>
                                            <td className="p-3 text-slate-400">
                                              {result.unit}
                                            </td>
                                            <td className="p-3 text-slate-400">
                                              {result.range}
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>

                                  <p className="text-xs text-slate-500 mt-4">
                                    Educational simulation only. These fictional values are
                                    not real laboratory measurements or diagnostic results.
                                  </p>
                                </div>
                              ) : (
                                <div className="bg-slate-900 rounded-xl p-4">
                                  <p className="text-slate-400">
                                    No CBC results are attached to this experiment.
                                    This may be a manually added or older experiment.
                                  </p>
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </>
                    ))}

                    {filteredExperiments.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-400">
                          No experiments found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Virtual Lab */}
        {activePage === 'Virtual Lab' && (
          <VirtualLabPage />
        )}

        {/* Microscope */}
        {activePage === 'Microscope' && (
          <MicroscopePage />
        )}

        {/* Reports */}
        {activePage === 'Reports' && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Reports</h2>
            <p className="text-slate-400 mb-8">
              Generate and download laboratory reports.
            </p>

            <button
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="bg-cyan-500 text-slate-950 font-semibold px-6 py-3 rounded-xl mb-6 hover:bg-cyan-400 disabled:opacity-50"
            >
              {generatingReport ? 'Generating...' : '+ Generate Report'}
            </button>

            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search reports..."
              className="block w-full md:w-80 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 mb-6 outline-none"
            />

            {reportError && (
              <p className="text-red-400 mb-4">{reportError}</p>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
              {loadingReports ? (
                <p className="p-6 text-slate-400">Loading reports...</p>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-slate-800 text-slate-300">
                    <tr>
                      <th className="p-4">Report Name</th>
                      <th className="p-4">Experiment</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredReports.map((item) => (
                      <tr key={item.id} className="border-t border-slate-800">
                        <td className="p-4">{item.title}</td>
                        <td className="p-4 text-slate-400">{item.experiment}</td>
                        <td className="p-4 text-slate-400">{item.date}</td>
                        <td className="p-4 text-green-400">{item.status}</td>
                        <td className="p-4">
                          <button
                            onClick={() => handleDownloadReport(item)}
                            className="text-cyan-400 hover:text-cyan-300"
                          >
                            Download
                          </button>
                        </td>
                      </tr>
                    ))}

                    {filteredReports.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-400">
                          No reports found. Generate your first report.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Settings */}
        {activePage === 'Settings' && (
          <div>
            <h2 className="text-3xl font-bold mb-2">Settings</h2>
            <p className="text-slate-400 mb-8">
              Manage your ClinLab preferences.
            </p>
            <SettingsPage />
          </div>
        )}

      </main>
    </div>
  )
}

export default DashboardLayout
