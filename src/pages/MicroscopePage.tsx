
import { useState } from 'react'
import {
  Microscope,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Info,
  CircleDot,
  Droplets
} from 'lucide-react'

type CellType = 'RBC' | 'WBC' | 'Platelet'

type Cell = {
  id: number
  x: number
  y: number
  type: CellType
  size: number
  rotation: number
}

const cells: Cell[] = [
  // Red blood cells
  { id: 1, x: 80, y: 80, type: 'RBC', size: 1, rotation: 15 },
  { id: 2, x: 195, y: 65, type: 'RBC', size: 1, rotation: 30 },
  { id: 3, x: 420, y: 75, type: 'RBC', size: 1, rotation: 10 },
  { id: 4, x: 570, y: 85, type: 'RBC', size: 1, rotation: 45 },
  { id: 5, x: 710, y: 90, type: 'RBC', size: 1, rotation: 20 },

  { id: 6, x: 120, y: 180, type: 'RBC', size: 1, rotation: 35 },
  { id: 7, x: 300, y: 160, type: 'RBC', size: 1, rotation: 5 },
  { id: 8, x: 500, y: 185, type: 'RBC', size: 1, rotation: 25 },
  { id: 9, x: 680, y: 200, type: 'RBC', size: 1, rotation: 50 },

  { id: 10, x: 65, y: 290, type: 'RBC', size: 1, rotation: 10 },
  { id: 11, x: 190, y: 280, type: 'RBC', size: 1, rotation: 40 },
  { id: 12, x: 390, y: 280, type: 'RBC', size: 1, rotation: 15 },
  { id: 13, x: 550, y: 290, type: 'RBC', size: 1, rotation: 30 },
  { id: 14, x: 730, y: 300, type: 'RBC', size: 1, rotation: 5 },

  { id: 15, x: 110, y: 400, type: 'RBC', size: 1, rotation: 20 },
  { id: 16, x: 270, y: 390, type: 'RBC', size: 1, rotation: 45 },
  { id: 17, x: 470, y: 405, type: 'RBC', size: 1, rotation: 10 },
  { id: 18, x: 640, y: 410, type: 'RBC', size: 1, rotation: 35 },

  { id: 19, x: 65, y: 520, type: 'RBC', size: 1, rotation: 25 },
  { id: 20, x: 220, y: 520, type: 'RBC', size: 1, rotation: 15 },
  { id: 21, x: 400, y: 520, type: 'RBC', size: 1, rotation: 40 },
  { id: 22, x: 570, y: 520, type: 'RBC', size: 1, rotation: 5 },
  { id: 23, x: 720, y: 520, type: 'RBC', size: 1, rotation: 30 },

  { id: 24, x: 155, y: 115, type: 'RBC', size: 0.9, rotation: 20 },
  { id: 25, x: 350, y: 105, type: 'RBC', size: 0.9, rotation: 50 },
  { id: 26, x: 620, y: 145, type: 'RBC', size: 0.9, rotation: 10 },
  { id: 27, x: 245, y: 230, type: 'RBC', size: 0.9, rotation: 35 },
  { id: 28, x: 450, y: 230, type: 'RBC', size: 0.9, rotation: 15 },
  { id: 29, x: 610, y: 245, type: 'RBC', size: 0.9, rotation: 45 },
  { id: 30, x: 155, y: 345, type: 'RBC', size: 0.9, rotation: 25 },
  { id: 31, x: 350, y: 350, type: 'RBC', size: 0.9, rotation: 5 },
  { id: 32, x: 570, y: 350, type: 'RBC', size: 0.9, rotation: 40 },
  { id: 33, x: 730, y: 450, type: 'RBC', size: 0.9, rotation: 15 },
  { id: 34, x: 350, y: 455, type: 'RBC', size: 0.9, rotation: 30 },
  { id: 35, x: 500, y: 455, type: 'RBC', size: 0.9, rotation: 50 },

  // White blood cells
  { id: 36, x: 350, y: 190, type: 'WBC', size: 1.15, rotation: 10 },
  { id: 37, x: 75, y: 455, type: 'WBC', size: 1.15, rotation: 20 },
  { id: 38, x: 700, y: 385, type: 'WBC', size: 1.15, rotation: 35 },
  { id: 39, x: 285, y: 470, type: 'WBC', size: 1.15, rotation: 5 },

  // Platelets
  { id: 40, x: 285, y: 95, type: 'Platelet', size: 1, rotation: 10 },
  { id: 41, x: 530, y: 120, type: 'Platelet', size: 1, rotation: 30 },
  { id: 42, x: 180, y: 220, type: 'Platelet', size: 1, rotation: 15 },
  { id: 43, x: 450, y: 320, type: 'Platelet', size: 1, rotation: 40 },
  { id: 44, x: 620, y: 475, type: 'Platelet', size: 1, rotation: 20 },
  { id: 45, x: 320, y: 550, type: 'Platelet', size: 1, rotation: 5 },
  { id: 46, x: 760, y: 160, type: 'Platelet', size: 1, rotation: 25 },
  { id: 47, x: 90, y: 350, type: 'Platelet', size: 1, rotation: 45 }
]

const cellInformation: Record<CellType, {
  name: string
  shortName: string
  color: string
  description: string
  appearance: string
  function: string
  count: string
}> = {
  RBC: {
    name: 'Red Blood Cell',
    shortName: 'RBC',
    color: 'text-red-400',
    description:
      'Red blood cells contain haemoglobin, a protein that helps transport oxygen around the body.',
    appearance:
      'Round, disc-shaped cells with a lighter central area.',
    function:
      'Transport oxygen to body tissues and carry some carbon dioxide away.',
    count:
      'The most numerous cellular component in normal blood.'
  },
  WBC: {
    name: 'White Blood Cell',
    shortName: 'WBC',
    color: 'text-purple-400',
    description:
      'White blood cells are important components of the immune system and help the body respond to infections.',
    appearance:
      'Larger cells with a visible purple nucleus in this illustration.',
    function:
      'Help defend the body against infections and foreign substances.',
    count:
      'Less numerous than red blood cells.'
  },
  Platelet: {
    name: 'Platelet',
    shortName: 'PLT',
    color: 'text-yellow-400',
    description:
      'Platelets are small blood components that help form clots and support wound healing.',
    appearance:
      'Small purple cell fragments in this illustration.',
    function:
      'Help blood clot and reduce bleeding when a blood vessel is injured.',
    count:
      'Much smaller than red and white blood cells.'
  }
}

function MicroscopePage() {
  const [selectedType, setSelectedType] = useState<CellType | 'All'>('All')
  const [selectedCell, setSelectedCell] = useState<number | null>(null)
  const [zoom, setZoom] = useState(1)

  const visibleCells = cells.filter(
    (cell) => selectedType === 'All' || cell.type === selectedType
  )

  const selectedCellData = cells.find(
    (cell) => cell.id === selectedCell
  )

  const selectedInfo = selectedCellData
    ? cellInformation[selectedCellData.type]
    : null

  const selectCell = (cellId: number) => {
    setSelectedCell(cellId)
  }

  const resetMicroscope = () => {
    setSelectedType('All')
    setSelectedCell(null)
    setZoom(1)
  }

  const changeFilter = (type: CellType | 'All') => {
    setSelectedType(type)
    setSelectedCell(null)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <Microscope className="text-cyan-400" size={32} />
            <h1 className="text-3xl font-bold">
              Virtual Blood Smear Microscope
            </h1>
          </div>

          <p className="text-slate-400 mt-2">
            Explore and identify different blood cell types.
          </p>
        </div>

        <button
          onClick={resetMicroscope}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700"
        >
          <RotateCcw size={18} />
          Reset Microscope
        </button>
      </div>

      {/* Educational Notice */}
      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 mb-6">
        <p className="text-cyan-300 font-medium">
          Educational Simulation Mode
        </p>
        <p className="text-slate-400 text-sm mt-1">
          This is an illustrative 2D cell model with simulated cells.
          It is not a real microscope image or a diagnostic tool.
        </p>
      </div>

      {/* Cell Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
        <h2 className="font-semibold mb-4">Select Cell Category</h2>

        <div className="flex flex-wrap gap-3">
          {(['All', 'RBC', 'WBC', 'Platelet'] as const).map((type) => (
            <button
              key={type}
              onClick={() => changeFilter(type)}
              className={`px-5 py-2 rounded-xl font-medium transition ${
                selectedType === type
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {type === 'All' ? 'All Cells' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Microscope Viewing Area */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl font-semibold">
              Microscope Viewing Area
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Click directly on any cell to inspect its information.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setZoom(Math.max(0.75, zoom - 0.25))}
              disabled={zoom <= 0.75}
              className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 disabled:opacity-40"
              aria-label="Zoom out"
            >
              <ZoomOut size={20} />
            </button>

            <span className="text-cyan-400 font-semibold min-w-16 text-center">
              {Math.round(zoom * 100)}%
            </span>

            <button
              onClick={() => setZoom(Math.min(1.75, zoom + 0.25))}
              disabled={zoom >= 1.75}
              className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 disabled:opacity-40"
              aria-label="Zoom in"
            >
              <ZoomIn size={20} />
            </button>
          </div>
        </div>

        {/* Blood Smear */}
        <div className="bg-[#f8e8e9] rounded-2xl overflow-hidden border-4 border-slate-700 shadow-inner">
          <svg
            viewBox="0 0 800 600"
            className="w-full h-auto"
            role="group"
            aria-label="Interactive illustrative blood smear"
          >
            <defs>
              <radialGradient id="smearBackground">
                <stop offset="0%" stopColor="#fff5f4" />
                <stop offset="100%" stopColor="#f5dfe3" />
              </radialGradient>

              <radialGradient id="rbcGradient">
                <stop offset="0%" stopColor="#f6b1b7" />
                <stop offset="65%" stopColor="#d96d80" />
                <stop offset="100%" stopColor="#b94461" />
              </radialGradient>

              <radialGradient id="wbcGradient">
                <stop offset="0%" stopColor="#f4e3f7" />
                <stop offset="100%" stopColor="#c99ad7" />
              </radialGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="800"
              height="600"
              fill="url(#smearBackground)"
            />

            <g transform={`translate(400 300) scale(${zoom}) translate(-400 -300)`}>
              {visibleCells.map((cell) => (
                <g
                  key={cell.id}
                  transform={`translate(${cell.x} ${cell.y}) rotate(${cell.rotation}) scale(${cell.size})`}
                  onClick={() => selectCell(cell.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      selectCell(cell.id)
                    }
                  }}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`Select ${cellInformation[cell.type].name}, cell ${cell.id}`}
                  aria-pressed={selectedCell === cell.id}
                  tabIndex={0}
                >
                  {/* Red Blood Cell */}
                  {cell.type === 'RBC' && (
                    <>
                      <ellipse
                        rx="34"
                        ry="29"
                        fill="url(#rbcGradient)"
                        stroke="#a83e59"
                        strokeWidth="2"
                      />

                      <ellipse
                        rx="17"
                        ry="12"
                        fill="#f5b4ba"
                        opacity="0.95"
                      />

                      <ellipse
                        cx="-6"
                        cy="-5"
                        rx="9"
                        ry="5"
                        fill="#f9c6ca"
                        opacity="0.55"
                      />
                    </>
                  )}

                  {/* White Blood Cell */}
                  {cell.type === 'WBC' && (
                    <>
                      <circle
                        r="43"
                        fill="url(#wbcGradient)"
                        stroke="#a855a8"
                        strokeWidth="3"
                      />

                      <path
                        d="M -20 -5
                        C -30 -27, 5 -34, 8 -12
                        C 30 -18, 32 17, 8 15
                        C -5 32, -30 17, -20 -5"
                        fill="#713c91"
                      />

                      <circle
                        cx="-25"
                        cy="-22"
                        r="4"
                        fill="#f3d9f2"
                      />
                      <circle
                        cx="25"
                        cy="25"
                        r="4"
                        fill="#f3d9f2"
                      />
                    </>
                  )}

                  {/* Platelet */}
                  {cell.type === 'Platelet' && (
                    <>
                      <path
                        d="M -12 -4 L -6 -12 L 4 -9 L 12 -2 L 8 9 L -3 12 L -12 5 Z"
                        fill="#7952a1"
                        stroke="#5b367c"
                        strokeWidth="2"
                      />
                      <circle
                        cx="-3"
                        cy="-3"
                        r="3"
                        fill="#d8b4e2"
                      />
                    </>
                  )}

                  {/* Clickable target */}
                  <circle
                    r={cell.type === 'Platelet' ? 28 : 48}
                    fill="transparent"
                    stroke="none"
                    pointerEvents="all"
                  />

                  {/* Selected Cell Marker */}
                  {selectedCell === cell.id && (
                    <circle
                      r={cell.type === 'Platelet' ? 22 : 49}
                      fill="none"
                      stroke="#0891b2"
                      strokeWidth="3"
                      strokeDasharray="5 4"
                      pointerEvents="none"
                    />
                  )}
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-5 mt-5 text-sm text-slate-300">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400" />
            Red Blood Cells
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-400" />
            White Blood Cells
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-violet-700" />
            Platelets
          </span>
        </div>
      </div>

      {/* Cell Information and Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Cell Information */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Info className="text-cyan-400" />
            <h2 className="text-xl font-semibold">
              Cell Information
            </h2>
          </div>

          {selectedInfo && selectedCellData ? (
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className={`text-2xl font-bold ${selectedInfo.color}`}>
                  {selectedInfo.name}
                </h3>

                <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-lg text-sm">
                  {selectedInfo.shortName}
                </span>
              </div>

              <p className="text-slate-400 text-sm mt-2">
                Selected Cell ID: {selectedCellData.id}
              </p>

              <p className="text-slate-300 mt-5 leading-7">
                {selectedInfo.description}
              </p>

              <div className="border-t border-slate-800 mt-5 pt-5 space-y-4">
                <p>
                  <span className="text-cyan-400 font-semibold">
                    Appearance:
                  </span>
                  <span className="text-slate-300">
                    {' '}{selectedInfo.appearance}
                  </span>
                </p>

                <p>
                  <span className="text-cyan-400 font-semibold">
                    Main Function:
                  </span>
                  <span className="text-slate-300">
                    {' '}{selectedInfo.function}
                  </span>
                </p>

                <p>
                  <span className="text-cyan-400 font-semibold">
                    Relative Count:
                  </span>
                  <span className="text-slate-300">
                    {' '}{selectedInfo.count}
                  </span>
                </p>
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                className="mt-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-slate-300"
              >
                Clear Selection
              </button>
            </div>
          ) : (
            <div className="text-center py-10">
              <CircleDot
                size={42}
                className="mx-auto text-slate-600 mb-4"
              />

              <p className="text-slate-300 font-medium">
                No Cell Selected
              </p>

              <p className="text-slate-500 text-sm mt-2">
                Click any illustrated cell in the microscope viewing area.
                Its information will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Simulation Overview */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Droplets className="text-cyan-400" />
            <h2 className="text-xl font-semibold">
              Simulation Overview
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-xl">
              <span className="text-slate-300">Visible Cells</span>
              <span className="text-cyan-400 font-bold text-xl">
                {visibleCells.length}
              </span>
            </div>

            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-xl">
              <span className="text-slate-300">Red Blood Cells</span>
              <span className="text-rose-400 font-bold">
                {visibleCells.filter((cell) => cell.type === 'RBC').length}
              </span>
            </div>

            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-xl">
              <span className="text-slate-300">White Blood Cells</span>
              <span className="text-purple-400 font-bold">
                {visibleCells.filter((cell) => cell.type === 'WBC').length}
              </span>
            </div>

            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-xl">
              <span className="text-slate-300">Platelets</span>
              <span className="text-yellow-400 font-bold">
                {visibleCells.filter((cell) => cell.type === 'Platelet').length}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-5 leading-5">
            Counts represent the illustrative cells displayed in this
            simulation only. They are not actual blood counts.
          </p>
        </div>
      </div>
    </div>
  )
}

export default MicroscopePage
