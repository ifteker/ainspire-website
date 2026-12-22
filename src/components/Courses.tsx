import { ArrowRight, Check, Clock, Users } from 'lucide-react'
import Reveal from './Reveal'

function PythonArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="60" y="18" width="200" height="114" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
      <circle cx="78" cy="34" r="4" fill="#38BDF8" />
      <circle cx="92" cy="34" r="4" fill="#8B5CF6" />
      <circle cx="106" cy="34" r="4" fill="rgba(255,255,255,0.35)" />
      <text x="78" y="66" fontSize="13" fill="#38BDF8" fontFamily="monospace">
        def learn(topic):
      </text>
      <text x="94" y="86" fontSize="13" fill="rgba(255,255,255,0.75)" fontFamily="monospace">
        print(topic)
      </text>
      <text x="78" y="110" fontSize="13" fill="#8B5CF6" fontFamily="monospace">
        learn("Python")
      </text>
    </svg>
  )
}

const aiLayers = [
  { x: 70, ys: [40, 75, 110] },
  { x: 160, ys: [28, 58, 92, 122] },
  { x: 250, ys: [58, 92] },
]

function AIArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      {aiLayers.slice(0, -1).flatMap((layer, i) =>
        layer.ys.flatMap((y1) =>
          aiLayers[i + 1].ys.map((y2) => (
            <line
              key={`${i}-${y1}-${y2}`}
              x1={layer.x}
              y1={y1}
              x2={aiLayers[i + 1].x}
              y2={y2}
              stroke="#38BDF8"
              strokeWidth="1"
              opacity="0.35"
            />
          )),
        ),
      )}
      {aiLayers.flatMap((layer, i) =>
        layer.ys.map((y) => (
          <circle
            key={`${i}-${y}`}
            cx={layer.x}
            cy={y}
            r="7"
            fill={i === 2 ? '#8B5CF6' : '#38BDF8'}
          />
        )),
      )}
    </svg>
  )
}

function RoboticsArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
        <path d="M115 75 H70 V40 H40" stroke="#38BDF8" />
        <path d="M205 75 H250 V110 H280" stroke="#38BDF8" />
        <path d="M115 95 H80 V122 H44" stroke="#38BDF8" />
      </g>
      <circle