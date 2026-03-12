import React, { useState } from 'react';

export default function CitizenApp() {
  const [report, setReport] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const submitSOS = () => {
    setSosActive(true);
    setTimeout(() => { setSubmitted(true); setSosActive(false); }, 2000);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="page-title"><span>📱</span> Citizen SOS Portal</div>
          <div className="page-subtitle">Push notifications · shelter finder · crowd-sourced intelligence · emergency SOS</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', padding: '8px 16px', borderRadius: 10 }}>
          <div className="pulse-dot" style={{ background: '#ef4444' }}></div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fca5a5', letterSpacing: '0.08em' }}>ALERT ACTIVE — EVACUATE SECTOR 7</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 28 }}>

        {/* Mobile Frame */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 340, background: '#0d0d0d', borderRadius: 48, padding: '12px 8px',
            boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.04)',
            position: 'relative'
          }}>
            {/* Speaker + Notch */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
              <div style={{ width: 60, height: 6, background: '#1a1a1a', borderRadius: 4 }}></div>
            </div>

            {/* Screen */}
            <div style={{ background: '#f1f5f9', borderRadius: 36, overflow: 'hidden', height: 660, display: 'flex', flexDirection: 'column' }}>
              {/* Status Bar */}
              <div style={{ background: '#1a1a2e', padding: '8px 20px', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
                <span style={{ fontWeight: 700 }}>9:41</span>
                <span>📶 ██</span>
              </div>

              {/* App Header */}
              <div style={{ background: 'linear-gradient(135deg, #dc2626, #991b1b)', padding: '18px 20px 22px', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '1.1rem', letterSpacing: '-0.3px' }}>IDIRS Alert</div>
                    <div style={{ fontSize: '0.65rem', opacity: 0.75, marginTop: 2 }}>National Disaster Response</div>
                  </div>
                  <div style={{ fontSize: '0.6rem', fontWeight: 700, background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: 20, letterSpacing: '0.05em' }}>
                    🔴 LIVE
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: 14, padding: 14 }}>
                  <div style={{ fontSize: '0.65rem', opacity: 0.8, marginBottom: 4, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Your area status</div>
                  <div style={{ fontWeight: 900, fontSize: '1.6rem', lineHeight: 1 }}>HIGH RISK⚠️</div>
                  <div style={{ fontSize: '0.8rem', marginTop: 6, opacity: 0.9 }}>Evacuate Sector 7 immediately via Route B</div>
                </div>
              </div>

              {/* App Body */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '16px 14px', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: 10 }}>

                {/* Action Buttons */}
                {[
                  { icon: '📍', title: 'Find Nearest Shelter', sub: '1.2km away • Shelter Alpha', color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
                  { icon: '🗺️', title: 'Safest Evacuation Route', sub: 'AI-optimized path • 14.2km', color: '#065f46', bg: '#ecfdf5', border: '#a7f3d0' },
                  { icon: '🆘', title: 'Emergency Contacts', sub: 'Helpline: 108 · NDRF: 011-237...', color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe' },
                ].map((a, i) => (
                  <button key={i} style={{
                    width: '100%', background: a.bg, border: `1px solid ${a.border}`, borderRadius: 14,
                    padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                    textAlign: 'left', transition: 'all 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
                  }}>
                    <div style={{ width: 40, height: 40, background: 'white', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                      {a.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f172a' }}>{a.title}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>{a.sub}</div>
                    </div>
                    <span style={{ color: a.color, fontSize: '1rem' }}>›</span>
                  </button>
                ))}

                {/* Report Form */}
                <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginTop: 4 }}>
                  <div style={{ padding: '12px 14px', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#0f172a' }}>📸 Report Incident</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 2 }}>Your report is sent to Command Center</div>
                  </div>
                  <textarea
                    value={report} onChange={e => setReport(e.target.value)}
                    placeholder="Describe what you see..."
                    style={{ width: '100%', padding: '10px 14px', height: 70, border: 'none', resize: 'none', fontSize: '0.82rem', color: '#0f172a', background: 'white', outline: 'none' }}
                  ></textarea>
                  <div style={{ padding: '8px 14px', background: '#f8fafc', display: 'flex', gap: 8, alignItems: 'center', borderTop: '1px solid #f1f5f9' }}>
                    <button style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 8, padding: '5px 10px', fontSize: '0.72rem', color: '#64748b', cursor: 'pointer' }}>📷 Photo</button>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontFamily: 'monospace', marginLeft: 2 }}>📍 13.08°N 80.27°E</div>
                  </div>
                  <button onClick={submitSOS} disabled={sosActive} style={{
                    width: '100%', padding: '14px', background: submitted ? '#10b981' : '#dc2626',
                    color: 'white', border: 'none', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer',
                    letterSpacing: '0.05em', transition: 'all 0.3s'
                  }}>
                    {submitted ? '✅ SOS SENT TO COMMAND CENTER' : sosActive ? 'Sending...' : '🆘 SEND EMERGENCY SOS'}
                  </button>
                </div>
              </div>
            </div>

            {/* Home Button */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
              <div style={{ width: 30, height: 4, background: '#1a1a1a', borderRadius: 4 }}></div>
            </div>
          </div>
        </div>

        {/* Features Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="glass" style={{ padding: 28 }}>
            <div style={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b', marginBottom: 20 }}>
              📱 Platform Capabilities
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { icon: '🔔', title: 'AI Push Notifications', desc: 'Early warnings delivered directly to citizen devices based on ward-level micro-prediction model flags 6–24h in advance.', color: '#3b82f6' },
                { icon: '📍', title: 'Live Shelter Guidance', desc: 'Syncs with the Dijkstra route optimizer on the Command server to guide users to the nearest safe shelter in real-time.', color: '#10b981' },
                { icon: '📸', title: 'Crowd-Source Intelligence', desc: 'Citizens upload photos and incident reports. AI validates and maps them directly onto the geospatial command dashboard.', color: '#f59e0b' },
                { icon: '🤖', title: 'AI Emergency Chatbot', desc: 'Citizens can ask "Where is shelter?", "Safest route?", "What to do during flood?" — AI responds with live contextual data.', color: '#a78bfa' },
                { icon: '🆘', title: 'Priority SOS Dispatch', desc: 'GPS-tagged alerts with photos are triaged by AI severity scoring and instantly routed to nearest rescue team in the command center.', color: '#ef4444' },
              ].map(f => (
                <div key={f.title} style={{ display: 'flex', gap: 16, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ width: 44, height: 44, background: `${f.color}15`, border: `1px solid ${f.color}30`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                    {f.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f1f5f9', marginBottom: 5 }}>{f.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Citizens Dashboard */}
          <div className="glass-sm" style={{ padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b', marginBottom: 14 }}>
              📊 Live Citizen Metrics
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { label: 'App Sessions', val: '89,412', color: '#3b82f6' },
                { label: 'SOS Sent', val: '1,204', color: '#ef4444' },
                { label: 'Reports Filed', val: '3,891', color: '#f59e0b' },
              ].map(m => (
                <div key={m.label} style={{ background: '#0f172a', borderRadius: 12, padding: '14px 12px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 900, fontSize: '1.2rem', color: m.color }}>{m.val}</div>
                  <div style={{ fontSize: '0.68rem', color: '#475569', marginTop: 4, fontWeight: 600 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
