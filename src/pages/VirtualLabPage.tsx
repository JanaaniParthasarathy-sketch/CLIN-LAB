
import { useRef, useState } from 'react'
import {
  FlaskConical,
  Microscope,
  Activity,
  Play,
  RotateCcw,
  CheckCircle2,
  TestTube2,
  Cpu,
  Droplet,
  ArrowRight,
  Beaker,
  FileDown,
  CloudUpload,
  AlertCircle
} from 'lucide-react'

import { auth } from '../firebase'
import { addExperimentToFirestore } from '../services/experimentService'

type LabStage = 'empty' | 'prepared' | 'loaded' | 'completed'

function VirtualLabPage() {
  const [stage, setStage] = useState<LabStage>('empty')
  const [selectedSample, setSelectedSample] = useState('Sample A')
  const [saveStatus, setSaveStatus] = useState<
    'idle' | 'saving' | 'saved' | 'error'
  >('idle')

  const saveStarted = useRef(false)

  const cbcResults = [
    { name: 'Red Blood Cells (RBC)', value: '4.8', unit: 'million/µL', range: '4.2–5.9' },
    { name: 'White Blood Cells (WBC)', value: '7.2', unit: 'thousand/µL', range: '4.0–11.0' },
    { name: 'Haemoglobin (HGB)', value: '14.2', unit: 'g/dL', range: '12.0–17.5' },
    { name: 'Platelets (PLT)', value: '250', unit: 'thousand/µL', range: '150–450' },
    { name: 'Haematocrit (HCT)', value: '42', unit: '%', range: '36–50' }
  ]

  const resetLab = () => {
    setStage('empty')
    setSelectedSample('Sample A')
    setSaveStatus('idle')
    saveStarted.current = false
  }

  // Save the completed CBC experiment to Firebase
  const completeSimulation = async () => {
    if (stage !== 'loaded' || saveStarted.current) {
      return
    }

    saveStarted.current = true
    setStage('completed')
    setSaveStatus('saving')

    const currentUser = auth.currentUser

    if (!currentUser) {
      setSaveStatus('error')
      return
    }

    try {
      await addExperimentToFirestore(currentUser.uid, {
        name: 'CBC Simulation',
        researcher: currentUser.displayName || currentUser.email || 'ClinLab User',
        status: 'Completed',
        sampleId: selectedSample,
        results: cbcResults
      })

      setSaveStatus('saved')
    } catch (error) {
      console.error('Error saving CBC experiment:', error)
      setSaveStatus('error')
    }
  }

  // Generate a printable CBC report
  const generateReport = () => {
    const reportWindow = window.open('', '_blank')

    if (!reportWindow) {
      alert('Please allow pop-ups for ClinLab to generate your report.')
      return
    }

    const reportDate = new Date().toLocaleString()

    const resultRows = cbcResults.map((item) => `
      <tr>
        <td>${item.name}</td>
        <td><strong>${item.value}</strong></td>
        <td>${item.unit}</td>
        <td>${item.range}</td>
      </tr>
    `).join('')

    const reportHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>ClinLab CBC Simulation Report</title>
        <meta charset="UTF-8" />

        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #1e293b;
          }

          .header {
            text-align: center;
            border-bottom: 3px solid #0891b2;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }

          .header h1 {
            color: #0891b2;
            margin-bottom: 5px;
          }

          .notice {
            background: #ecfeff;
            border: 1px solid #67e8f9;
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
          }

          .details {
            margin-bottom: 25px;
            line-height: 1.9;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th {
            background: #e0f2fe;
            color: #0e7490;
            text-align: left;
          }

          th, td {
            border: 1px solid #cbd5e1;
            padding: 13px;
          }

          tr:nth-child(even) {
            background: #f8fafc;
          }

          .footer {
            margin-top: 35px;
            padding-top: 15px;
            border-top: 1px solid #cbd5e1;
            font-size: 12px;
            color: #64748b;
          }

          .print-button {
            background: #0891b2;
            color: white;
            border: none;
            padding: 12px 22px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 15px;
            margin-bottom: 25px;
          }

          @media print {
            body {
              margin: 15mm;
            }

            .print-button {
              display: none;
            }
          }
        </style>
      </head>

      <body>

        <button class="print-button" onclick="window.print()">
          Print / Save as PDF
        </button>

        <div class="header">
          <h1>CLINLAB</h1>
          <h2>Complete Blood Count (CBC) Report</h2>
          <p>Virtual Hematology Laboratory</p>
        </div>

        <div class="notice">
          <strong>EDUCATIONAL SIMULATION REPORT</strong>
          <p>
            This report contains fictional data generated by the ClinLab
            educational simulator. It is not a real laboratory report,
            medical test or diagnostic document.
          </p>
        </div>

        <div class="details">
          <strong>Sample ID:</strong> ${selectedSample}<br />
          <strong>Test:</strong> Complete Blood Count (CBC)<br />
          <strong>Report Date:</strong> ${reportDate}<br />
          <strong>Analyzer:</strong> ClinLab Virtual Hematology Analyzer<br />
          <strong>Status:</strong> Simulation Completed
        </div>

        <h3>CBC Test Results</h3>

        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Result</th>
              <th>Unit</th>
              <th>Illustrative Reference Range</th>
            </tr>
          </thead>

          <tbody>
            ${resultRows}
          </tbody>
        </table>

        <div class="notice">
          <strong>Important Information</strong>
          <p>
            The displayed values are fictional demonstration values.
            Reference intervals can vary by laboratory, age and other factors.
            This report must not be used for medical decisions.
          </p>
        </div>

        <div class="footer">
          ClinLab Virtual Laboratory | Educational Simulation<br />
          Generated electronically by the ClinLab CBC Simulator.
        </div>

      </body>
      </html>
    `

    reportWindow.document.open()
    reportWindow.document.write(reportHTML)
    reportWindow.document.close()
    reportWindow.focus()
  }

  const steps = [
    { label: 'Prepare Sample', complete: stage !== 'empty' },
    { label: 'Load Analyzer', complete: stage === 'loaded' || stage === 'completed' },
    { label: 'Run CBC Test', complete: stage === 'completed' }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 mb-2">
            <FlaskConical size={22} />
            <span className="text-sm font-semibold tracking-widest uppercase">
              ClinLab Virtual Laboratory
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">
            CBC Simulator
          </h1>

          <p className="text-slate-400 mt-2">
            Interactive hematology laboratory experiment
          </p>
        </div>

        <button
          onClick={resetLab}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition"
        >
          <RotateCcw size={17} />
          Reset Experiment
        </button>
      </div>

      {/* Simulation notice */}
      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 mb-8 flex gap-3">
        <Activity className="text-cyan-400 shrink-0" size={22} />

        <div>
          <p className="font-semibold text-cyan-300">
            Educational Simulation Mode
          </p>

          <p className="text-sm text-slate-300 mt-1">
            This virtual experiment uses fictional sample data. It does not
            perform real laboratory testing or provide medical diagnoses.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
        <h2 className="font-semibold text-lg mb-6">Experiment Progress</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, index) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step.complete
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-slate-800 text-slate-400'
              }`}>
                {step.complete
                  ? <CheckCircle2 size={21} />
                  : index + 1
                }
              </div>

              <div>
                <p className="font-medium">{step.label}</p>
                <p className="text-xs text-slate-500">
                  {step.complete ? 'Completed' : 'Waiting'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Laboratory workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

        {/* Sample preparation */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-red-500/10 rounded-xl">
              <TestTube2 className="text-red-400" size={24} />
            </div>

            <div>
              <h2 className="font-semibold text-lg">Sample Station</h2>
              <p className="text-xs text-slate-400">Virtual sample preparation</p>
            </div>
          </div>

          <div className="h-52 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">

            <div className="flex flex-col items-center">
              <div className="w-12 h-5 bg-slate-400 rounded-t-md border border-slate-300" />

              <div className="w-10 h-28 border-2 border-slate-400 rounded-b-xl relative overflow-hidden bg-slate-800/50">
                <div className={`absolute bottom-0 left-0 right-0 transition-all duration-700 ${
                  stage === 'empty' ? 'h-0' : 'h-2/3'
                } bg-red-600/90`}>
                  <div className="absolute inset-0 bg-red-400/20" />
                </div>
              </div>

              <span className="text-xs text-slate-400 mt-3">
                {stage === 'empty' ? 'Empty tube' : selectedSample}
              </span>
            </div>

            {stage !== 'empty' && (
              <div className="absolute top-3 right-3 text-green-400">
                <CheckCircle2 size={20} />
              </div>
            )}
          </div>

          <label className="block text-sm text-slate-400 mt-5 mb-2">
            Select virtual sample
          </label>

          <select
            value={selectedSample}
            onChange={(event) => setSelectedSample(event.target.value)}
            disabled={stage !== 'empty'}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none"
          >
            <option>Sample A</option>
            <option>Sample B</option>
            <option>Sample C</option>
          </select>

          <button
            onClick={() => setStage('prepared')}
            disabled={stage !== 'empty'}
            className="w-full mt-5 bg-cyan-500 text-slate-950 font-semibold p-3 rounded-xl hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="flex justify-center items-center gap-2">
              <Droplet size={18} />
              Prepare Sample
            </span>
          </button>

          <p className="text-xs text-slate-500 mt-3">
            Prepare a fictional sample for the simulated experiment.
          </p>
        </div>

        {/* Analyzer */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-cyan-500/10 rounded-xl">
              <Cpu className="text-cyan-400" size={24} />
            </div>

            <div>
              <h2 className="font-semibold text-lg">Hematology Analyzer</h2>
              <p className="text-xs text-slate-400">Automated CBC instrument</p>
            </div>
          </div>

          <div className="h-52 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center">

            <div className="w-52 bg-slate-700 rounded-xl p-3 shadow-2xl border border-slate-600">

              <div className="bg-slate-950 rounded-lg p-3 mb-3 border border-cyan-500/30">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-cyan-400 font-semibold">
                    CLINLAB ANALYZER
                  </span>

                  <span className={`w-2 h-2 rounded-full ${
                    stage === 'completed' ? 'bg-green-400' : 'bg-cyan-400'
                  }`} />
                </div>

                <div className="text-center py-4">
                  <p className="text-cyan-300 text-2xl font-bold">
                    {stage === 'completed' ? 'DONE' : stage === 'loaded' ? 'READY' : 'STANDBY'}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {stage === 'completed' ? 'Analysis complete' : 'CBC System'}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 justify-center mb-3">
                <div className="w-14 h-12 bg-slate-800 rounded-md border border-slate-600" />
                <div className="w-14 h-12 bg-slate-800 rounded-md border border-slate-600" />
                <div className="w-14 h-12 bg-slate-800 rounded-md border border-slate-600" />
              </div>

              <div className="bg-slate-800 rounded-md h-3 border border-slate-600" />

              <div className="text-center text-xs text-slate-400 mt-2">
                Sample loading chamber
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Analyzer status</span>

              <span className={stage === 'completed' ? 'text-green-400' : 'text-cyan-400'}>
                {stage === 'completed' ? 'Completed' : stage === 'loaded' ? 'Sample Loaded' : 'Standby'}
              </span>
            </div>

            <button
              onClick={() => setStage('loaded')}
              disabled={stage !== 'prepared'}
              className="w-full bg-slate-700 text-white font-semibold p-3 rounded-xl hover:bg-slate-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-2">
                Load Sample <ArrowRight size={18} />
              </span>
            </button>
          </div>
        </div>

        {/* Experiment controls */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Microscope className="text-purple-400" size={24} />
            </div>

            <div>
              <h2 className="font-semibold text-lg">Experiment Control</h2>
              <p className="text-xs text-slate-400">CBC testing workflow</p>
            </div>
          </div>

          <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 mb-5">
            <p className="text-sm text-slate-400">Current sample</p>

            <p className="text-2xl font-bold text-white mt-2">
              {stage === 'empty' ? 'Not selected' : selectedSample}
            </p>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <p className="text-sm text-slate-400">Test type</p>

              <p className="text-cyan-400 font-semibold mt-1">
                Complete Blood Count
              </p>
            </div>
          </div>

          <button
            onClick={completeSimulation}
            disabled={stage !== 'loaded'}
            className="w-full bg-purple-500 text-white font-semibold p-3 rounded-xl hover:bg-purple-400 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="flex items-center justify-center gap-2">
              <Play size={18} />
              Run CBC Simulation
            </span>
          </button>

          <p className="text-xs text-slate-500 mt-3">
            The simulated analyzer will produce educational sample results.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold">CBC Test Results</h2>

            <p className="text-sm text-slate-400 mt-1">
              Simulated hematology analysis
            </p>
          </div>

          {stage === 'completed' && (
            <span className="bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              <CheckCircle2 size={16} />
              Simulation completed
            </span>
          )}
        </div>

        {stage !== 'completed' ? (
          <div className="py-12 text-center border border-dashed border-slate-700 rounded-xl">
            <Beaker className="mx-auto text-slate-600 mb-4" size={42} />

            <h3 className="text-lg font-semibold text-slate-300">
              No results available yet
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Complete the sample preparation and analyzer workflow to view results.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-800 text-slate-300">
                  <tr>
                    <th className="p-4">Parameter</th>
                    <th className="p-4">Result</th>
                    <th className="p-4">Unit</th>
                    <th className="p-4">Illustrative Reference Range</th>
                  </tr>
                </thead>

                <tbody>
                  {cbcResults.map((item) => (
                    <tr key={item.name} className="border-t border-slate-800">
                      <td className="p-4 font-medium">{item.name}</td>
                      <td className="p-4 text-cyan-400 font-bold">{item.value}</td>
                      <td className="p-4 text-slate-400">{item.unit}</td>
                      <td className="p-4 text-slate-400">{item.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Firebase save status */}
            <div className="mt-6 p-4 bg-slate-950 rounded-xl border border-slate-800">
              {saveStatus === 'saving' && (
                <p className="text-cyan-400 flex items-center gap-2">
                  <CloudUpload size={18} />
                  Saving experiment to Firebase...
                </p>
              )}

              {saveStatus === 'saved' && (
                <p className="text-green-400 flex items-center gap-2 font-semibold">
                  <CheckCircle2 size={18} />
                  Experiment successfully saved to Firebase.
                </p>
              )}

              {saveStatus === 'error' && (
                <p className="text-amber-400 flex items-center gap-2">
                  <AlertCircle size={18} />
                  Simulation completed, but saving failed. Check your login and Firebase connection.
                </p>
              )}

              {saveStatus === 'idle' && (
                <p className="text-slate-400">
                  Experiment save status is not available.
                </p>
              )}
            </div>

            <div className="mt-4 p-4 bg-slate-950 rounded-xl border border-slate-800">
              <p className="text-green-400 font-semibold">
                <CheckCircle2 size={17} className="inline mr-2" />
                Simulation successfully completed.
              </p>

              <p className="text-sm text-slate-400 mt-2">
                These fictional values are provided for demonstrating a CBC
                results interface. Reference intervals vary by laboratory,
                age and other factors; these results are not diagnostic.
              </p>
            </div>

            {/* Report Generator */}
            <div className="mt-6 p-5 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-cyan-300">
                    CBC Report Generator
                  </h3>

                  <p className="text-sm text-slate-400 mt-1">
                    Generate a printable report containing your simulated CBC results.
                  </p>
                </div>

                <button
                  onClick={generateReport}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold hover:bg-cyan-400 transition"
                >
                  <FileDown size={19} />
                  Generate CBC Report
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 text-center text-slate-500 text-sm">
        ClinLab Virtual Laboratory • Educational Simulation
      </div>

    </div>
  )
}

export default VirtualLabPage
