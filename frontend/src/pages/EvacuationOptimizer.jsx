import React, { useState } from 'react';

const ORIGINS = ['EVAC_ALPHA – Sector 7 (Submerged)', 'DELTA_POINT – Highway 44 Blockage', 'ZONE_9 – Residential District'];
const DESTS = ['Shelter_7 – Elevated Ground (+42m)', 'Medical Station Beta (Specialized)', 'Govt Relief Camp – OMR Road'];

export default function EvacuationOptimizer() {
  const [origin, setOrigin] = useState(ORIGINS[0]);
  const [dest, setDest] = useState(DESTS[0]);
  const [sealeRoads, setSealedRoads] = useState(true);
  const [computing, setComputing] = useState(false);
  const [route, setRoute] = useState(null);
  const [tab, setTab] = useState('route');

  const calculate = () => {
    setComputing(true);
    setRoute(null);
    setTimeout(() => {
      setRoute({ distance: '14.2 KM', time: '45 MINS', nodes: 7, bypassed: 3 });
      setComputing(false);
    }, 2200);
  };

  return (
    <div className="fade-up">
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="page-title">Smart Evacuation &amp; Rescue AI</div>
          <div className="page-subtitle">Dijkstra graph algorithm · real-time flood bypass · convoy coordination</div>
        </div>
        <div style={{ display: 'flex', gap: 6, background: 'var(--surface2)', borderRadius: 10, padding: 4, border: '1px solid var(--border)' }}>
          {['route', 'resources'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '8px 18px', border: 'none', cursor: 'pointer', borderRadius: 7, fontWeight: 700, fontSize: '0.72rem',
              letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'all 0.2s',
              background: tab === t ? 'var(--amber)' : 'transparent',
              color: tab === t ? 'var(--bg)' : 'var(--muted)',
            }}>
              {t === 'route' ? '📍 Route AI' : '⚙️ Asset Allocator'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-12" style={{ alignItems: 'stretch' }}>

        {/* Radar / Visual Canvas */}
        <div className="col-8 card" style={{ height: 600 }}>
          <div className="card-header">
            <div className="card-title">📡 Live Drone Topography Feed</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge badge-red">Flood Zones</span>
              <span className="badge badge-blue">Optimal Route</span>
            </div>
          </div>

          <div className="card-body" style={{ padding: 12, display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, position: 'relative', background: 'var(--bg)', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border2)' }}>
              {/* Grid lines */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.1 }}>
                <defs>
                  <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--blue)" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Main SVG Visualization */}
              <svg viewBox="0 0 600 400" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
                {/* Flood zones */}
                <circle cx="180" cy="220" r="90" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.3)" strokeWidth="1.5" strokeDasharray="6 3"/>
                <circle cx="320" cy="160" r="55" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.25)" strokeWidth="1.5" strokeDasharray="6 3"/>

                {/* Road network */}
                <g stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none">
                  <path d="M 60 340 L 60 140 L 480 60"/>
                  <path d="M 60 240 L 250 240 L 480 140"/>
                  <path d="M 180 340 L 180 120 L 480 60"/>
                  <path d="M 60 340 L 480 340 L 480 60"/>
                </g>

                {/* Blocked roads */}
                <g stroke="rgba(239,68,68,0.4)" strokeWidth="2.5" strokeDasharray="4 4">
                  <path d="M 180 240 L 320 200"/>
                  <path d="M 60 240 L 180 220"/>
                </g>
                <text x="130" y="235" fill="var(--red)" fontSize="9" fontWeight="800" style={{ letterSpacing: '0.05em' }}>FLOODED</text>
                <text x="245" y="235" fill="var(--red)" fontSize="9" fontWeight="800" style={{ letterSpacing: '0.05em' }}>BLOCKED</text>

                {/* Optimal route */}
                {route && (
                  <path d="M 60 340 Q 80 280, 60 160 Q 80 100, 240 70 L 480 60"
                    stroke="var(--blue)" strokeWidth="5" fill="none" strokeLinecap="round"
                    strokeDasharray="1000" strokeDashoffset="0"
                    style={{ animation: 'draw 2s ease-out forwards', filter: 'drop-shadow(0 0 12px rgba(59,130,246,0.6))' }}
                  />
                )}

                {/* Nodes */}
                <circle cx="60" cy="340" r="10" fill="var(--amber)" style={{ filter: 'drop-shadow(0 0 10px var(--amber))' }}/>
                <text x="75" y="344" fill="var(--amber)" fontSize="10" fontWeight="900">EVAC POINT A</text>

                <circle cx="480" cy="60" r="10" fill="var(--green)" style={{ filter: 'drop-shadow(0 0 10px var(--green))' }}/>
                <text x="390" y="64" fill="var(--green)" fontSize="10" fontWeight="900" style={{ textAnchor: 'end' }}>SHELTER_7</text>

                {computing && (
                  <>
                    <circle cx="60" cy="340" r="20" fill="none" stroke="var(--amber)" strokeWidth="2" opacity="0.4" style={{ animation: 'pulse 1.5s infinite' }}/>
                    <text x="300" y="200" fill="var(--blue)" fontSize="14" fontWeight="800" style={{ textAnchor: 'middle', letterSpacing: '0.1em' }}>COMPUTING OPTIMAL PATH...</text>
                  </>
                )}
              </svg>

              {/* Metric Overlays */}
              <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, display: 'flex', gap: 10 }}>
                <div style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(4px)', border: '1px solid var(--border2)', borderRadius: 10, padding: '12px 16px', flex: 1 }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>Displaced</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text)' }}>412</div>
                </div>
                <div style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(4px)', border: '1px solid var(--border2)', borderRadius: 10, padding: '12px 16px', flex: 1 }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>Convoy Ready</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--amber)' }}>14</div>
                </div>
                <div style={{ background: route ? 'rgba(16,185,129,0.1)' : 'rgba(15,23,42,0.85)', backdropFilter: 'blur(4px)', border: `1px solid ${route ? 'rgba(16,185,129,0.3)' : 'var(--border2)'}`, borderRadius: 10, padding: '12px 16px', flex: 2 }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>Shelter Capacity</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--green)' }}>SafeZone 7: 62% Filled</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {tab === 'route' ? (
            <>
              <div className="card">
                <div className="card-header"><div className="card-title">🗺️ GRAPH PARAMETERS</div></div>
                <div className="card-body">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="form-group">
                      <label className="form-label">Extraction Zero-Point</label>
                      <select className="form-select" value={origin} onChange={e => setOrigin(e.target.value)}>
                        {ORIGINS.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Target Safe Zone</label>
                      <select className="form-select" value={dest} onChange={e => setDest(e.target.value)}>
                        {DESTS.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <label className="flex items-center gap-8" style={{ fontSize: '0.82rem', color: 'var(--muted)', cursor: 'pointer' }}>
                        <input type="checkbox" checked={sealeRoads} onChange={e => setSealedRoads(e.target.checked)} style={{ accentColor: 'var(--amber)' }}/>
                        Prioritize elevated arterial roads
                      </label>
                      <label className="flex items-center gap-8" style={{ fontSize: '0.82rem', color: 'var(--muted)', cursor: 'pointer' }}>
                        <input type="checkbox" style={{ accentColor: 'var(--amber)' }}/>
                        Avoid active high-water corridors
                      </label>
                    </div>

                    <button onClick={calculate} disabled={computing} className="btn btn-primary btn-full" style={{ background: 'var(--amber)', color: 'var(--bg)', borderRadius: 12 }}>
                      {computing ? (
                        <><div className="spin" style={{ width: 14, height: 14, border: '2px solid rgba(0,0,0,0.2)', borderTopColor: 'var(--bg)', borderRadius: '50%' }}></div> WEIGHING EDGES...</>
                      ) : (
                        <><span>🛰️</span> GENERATE SAFEST ROUTE</>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {route && (
                <div className="card fade-up">
                  <div className="card-header"><div className="card-title">📊 TELEMETRY OUTPUT</div></div>
                  <div className="card-body p-0">
                    {[
                      { label: 'Viable Distance', value: route.distance, color: 'var(--text)' },
                      { label: 'Est. Travel Time', value: route.time, color: 'var(--amber)' },
                      { label: 'Nodes Scanned', value: route.nodes, color: 'var(--blue)' },
                      { label: 'Hazards Bypassed', value: `${route.bypassed} Hazards`, color: 'var(--green)' },
                    ].map((t, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 20px', borderBottom: idx === 3 ? 'none' : '1px solid var(--border2)' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--dim)', fontWeight: 600 }}>{t.label}</span>
                        <span className="mono" style={{ fontSize: '0.9rem', fontWeight: 800, color: t.color }}>{t.value}</span>
                      </div>
                    ))}
                    <div style={{ padding: 16 }}>
                      <button className="btn btn-outline btn-full" style={{ borderRadius: 10 }}>📡 TRANSMIT TO EMERGENCY CONVOY</button>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="card">
              <div className="card-header"><div className="card-title">⚙️ ASSET ALLOCATION</div></div>
              <div className="card-body">
                {[
                  { label: 'Ambulances Ready', val: '4/18', color: 'var(--red)', icon: '🚑' },
                  { label: 'Rescue Drones', val: '3/12', color: 'var(--purple)', icon: '🚁' },
                  { label: 'Shelter Beds Free', val: '312/800', color: 'var(--green)', icon: '🏠' },
                  { label: 'Tankers Online', val: '2/6', color: 'var(--blue)', icon: '🚰' },
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: i === 3 ? 'none' : '1px solid var(--border2)' }}>
                    <div style={{ fontSize: '1.4rem' }}>{r.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>{r.label}</div>
                    </div>
                    <div className="mono" style={{ fontWeight: 800, color: r.color, fontSize: '0.95rem' }}>{r.val}</div>
                  </div>
                ))}
                <button className="btn btn-primary btn-full mt-16">🤖 LAUNCH ALLOCATION ENGINE</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes draw { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }
      `}</style>
    </div>
  );
}
