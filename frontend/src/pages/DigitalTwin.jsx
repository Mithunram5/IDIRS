import React, { useState } from 'react';

export default function DigitalTwin() {
  const [playing, setPlaying] = useState(false);
  const [params, setParams] = useState({ rainfall: 180, dam: 65, tide: 2.5, cyclone: 1 });
  const [hours, setHours] = useState(0);

  React.useEffect(() => {
    if (!playing) { setHours(0); return; }
    const id = setInterval(() => setHours(h => h + 1), 800);
    return () => clearInterval(id);
  }, [playing]);

  const flood = Math.min(100, (params.rainfall / 400) * 38 + (params.dam / 100) * 38 + (params.tide / 8) * 24);
  const displaced = Math.floor(flood * flood * 28);
  const submerged = Math.round(flood * 0.062 * 10) / 10;

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="page-title"><span>🌐</span> Digital Twin Simulator</div>
          <div className="page-subtitle">Proactive damage forecasting · virtual city meshing · flood propagation modelling</div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {playing && (
            <div style={{ fontFamily: 'JetBrains Mono, monospace', color: '#06b6d4', fontSize: '0.85rem', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)', padding: '8px 14px', borderRadius: 8 }}>
              T+{String(Math.floor(hours / 60)).padStart(2, '0')}:{String(hours % 60).padStart(2, '0')} SIM HR
            </div>
          )}
          <button onClick={() => setPlaying(p => !p)} className={`btn ${playing ? 'btn-red' : 'btn-cyan'}`} style={{ minWidth: 160 }}>
            {playing ? <><span>⏸</span> Halt Simulation</> : <><span>▶</span> Execute Simulation</>}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24, height: 'calc(100vh - 200px)', maxHeight: 600 }}>

        {/* Params Panel */}
        <div className="glass" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b' }}>
            ⚙️ Physical Parameters
          </div>

          {[
            { key: 'rainfall', label: 'Sustained Rainfall', unit: 'mm/24h', min: 10, max: 400, color: '#3b82f6', icon: '🌧️' },
            { key: 'dam', label: 'Reservoir Spillway', unit: '%', min: 0, max: 100, color: '#ef4444', icon: '🏞️' },
            { key: 'tide', label: 'Storm Surge Height', unit: 'm', min: 0, max: 8, step: 0.1, color: '#f59e0b', icon: '🌊' },
            { key: 'cyclone', label: 'Cyclone Intensity', unit: 'cat', min: 0, max: 5, step: 0.5, color: '#a78bfa', icon: '🌀' },
          ].map(p => (
            <div key={p.key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{p.icon} {p.label}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', fontWeight: 700, color: p.color }}>
                  {params[p.key]} <span style={{ fontSize: '0.7rem', color: '#475569' }}>{p.unit}</span>
                </span>
              </div>
              <input type="range" min={p.min} max={p.max} step={p.step || 1}
                value={params[p.key]}
                onChange={e => setParams(prev => ({ ...prev, [p.key]: parseFloat(e.target.value) }))}
                style={{ accentColor: p.color }}
              />
            </div>
          ))}

          {/* Impact Summary */}
          <div style={{ marginTop: 'auto', background: '#0f172a', borderRadius: 14, padding: 18, border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontWeight: 700, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', marginBottom: 14 }}>
              📊 Projected Impact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Flood Coverage</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#3b82f6' }}>{flood.toFixed(1)}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Submerged Area</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#f59e0b' }}>{submerged} sq km</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12 }}>
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Est. Displaced</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#ef4444', fontSize: '1.1rem' }}>
                  {displaced.toLocaleString()}+
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulation Canvas */}
        <div style={{
          position: 'relative', background: '#030810', border: '1px solid rgba(6,182,212,0.2)',
          borderRadius: 20, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>

          {/* Background grid */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 }}>
            <defs>
              <pattern id="citygrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#06b6d4" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#citygrid)" />
          </svg>

          {/* 3D City Isometric */}
          <svg viewBox="0 0 700 460" style={{ width: '85%', maxWidth: 700, position: 'relative', zIndex: 2 }}>
            {/* Ground plane */}
            <polygon points="350,420 50,270 350,120 650,270" fill="rgba(15,23,42,0.8)" stroke="rgba(6,182,212,0.2)" strokeWidth="1"/>

            {/* City blocks */}
            {[
              { points: "350,250 420,215 420,160 350,195", dark: "rgba(6,182,212,0.15)", light: "rgba(6,182,212,0.08)" },
              { points: "290,250 350,215 350,155 290,190", dark: "rgba(6,182,212,0.12)", light: "rgba(6,182,212,0.06)" },
              { points: "420,250 490,215 490,185 420,220", dark: "rgba(6,182,212,0.18)", light: "rgba(6,182,212,0.1)" },
              { points: "230,260 290,225 290,185 230,220", dark: "rgba(6,182,212,0.1)", light: "rgba(6,182,212,0.05)" },
              { points: "490,255 550,220 550,200 490,235", dark: "rgba(6,182,212,0.14)", light: "rgba(6,182,212,0.07)" },
              { points: "170,265 230,230 230,210 170,245", dark: "rgba(6,182,212,0.1)", light: "rgba(6,182,212,0.05)" },
              { points: "350,305 420,270 420,250 350,285", dark: "rgba(6,182,212,0.12)", light: "rgba(6,182,212,0.06)" },
              { points: "280,305 350,270 350,250 280,285", dark: "rgba(6,182,212,0.1)", light: "rgba(6,182,212,0.05)" },
            ].map((b, i) => (
              <polygon key={i} points={b.points} fill={b.dark} stroke="rgba(6,182,212,0.3)" strokeWidth="0.8"/>
            ))}

            {/* Water layer - dynamic height based on flood% */}
            <clipPath id="floodClip">
              <polygon points="350,420 50,270 350,120 650,270"/>
            </clipPath>
            <rect x="0" y={460 - (flood * 3.4)} width="700" height="460" fill="rgba(59,130,246,0.35)" clipPath="url(#floodClip)"
              style={{ transition: 'y 0.8s ease' }}
            />
            {/* Water surface shimmer */}
            {flood > 5 && (
              <rect x="0" y={460 - (flood * 3.4)} width="700" height="4" fill="rgba(99,102,241,0.6)" clipPath="url(#floodClip)"
                style={{ transition: 'y 0.8s ease' }}
              />
            )}

            {/* Grid lines on ground */}
            <g stroke="rgba(6,182,212,0.08)" strokeWidth="1" clipPath="url(#floodClip)">
              {[0, 1, 2, 3, 4].map(i => (
                <line key={i} x1={50 + i * 150} y1={270 + i * 50} x2={50 + i * 150 + 300} y2={270 + i * 50 - 150}/>
              ))}
            </g>

            {/* Labels */}
            <text x="350" y="108" textAnchor="middle" fill="#06b6d4" fontSize="10" fontWeight="700" opacity="0.7" letterSpacing="2">WARD ALPHA</text>
            <text x="350" y="432" textAnchor="middle" fill="#475569" fontSize="9" letterSpacing="1">GROUND PLANE — ELEVATION 0m AMSL</text>

            {/* Flood depth indicator */}
            {flood > 10 && (
              <text x="130" y={450 - (flood * 3.4) + 12} fill="rgba(99,102,241,0.9)" fontSize="9" fontWeight="700">
                ↕ {(flood * 0.06).toFixed(1)}m DEPTH
              </text>
            )}
          </svg>

          {/* Toolbar */}
          <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 6, background: 'rgba(3,8,16,0.8)', borderRadius: 8, padding: 4, border: '1px solid rgba(6,182,212,0.2)' }}>
            {['Terrain', 'Extrude', 'Water Layer'].map(t => (
              <button key={t} style={{
                padding: '5px 12px', background: t === 'Terrain' ? 'rgba(6,182,212,0.15)' : 'transparent',
                border: 'none', borderRadius: 5, color: t === 'Terrain' ? '#06b6d4' : '#475569',
                fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.05em'
              }}>{t}</button>
            ))}
          </div>

          {/* Status overlay */}
          <div style={{ position: 'absolute', top: 16, right: 16, textAlign: 'right' }}>
            <div style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: '#06b6d4',
              background: 'rgba(3,8,16,0.8)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 8, padding: '8px 12px'
            }}>
              {playing ? (
                <><div className="pulse-dot" style={{ display: 'inline-block', marginRight: 6 }}></div>SIMULATION ACTIVE</>
              ) : 'SIMULATION PAUSED'}
            </div>
          </div>

          {/* Bottom info bar */}
          <div style={{ position: 'absolute', bottom: 16, inset: '0 16px auto', display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'flex-end' }}>
            <div style={{ background: 'rgba(3,8,16,0.85)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, padding: '8px 16px', fontSize: '0.75rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
              Engine: GeoFluid Propagation v4.1 · CUDA Enabled
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
