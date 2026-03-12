import React, { useState } from 'react';

/* ── Mock Data ── */
const INCIDENTS = [
  { id: 'INC-041', type: 'Flash Flood',    severity: 'High',     location: 'Adyar Basin',       district: 'Chennai',    affected: 840,   priority: 1 },
  { id: 'INC-040', type: 'Cyclone Alert',  severity: 'Critical', location: 'Marina Coastal',    district: 'Chennai',    affected: 22000, priority: 0 },
  { id: 'INC-039', type: 'Landslide',      severity: 'Medium',   location: 'Coonoor Road',      district: 'Ooty',       affected: 200,   priority: 2 },
  { id: 'INC-037', type: 'Dam Overflow',   severity: 'High',     location: 'Chembarambakkam',   district: 'Tiruvallur', affected: 8000,  priority: 3 },
];

const INIT_RESOURCES = [
  { id: 'RES-001', name: 'Rescue Boat Alpha',  type: 'Watercraft',  status: 'Available', location: 'GH Chennai Base',    assignedTo: null },
  { id: 'RES-002', name: 'Ambulance Unit 04',  type: 'Ambulance',   status: 'Available', location: 'Adyar Station',       assignedTo: null },
  { id: 'RES-003', name: 'NDRF Team Bravo',    type: 'Rescue Team', status: 'Standby',   location: 'NDRF Camp, Chennai', assignedTo: null },
  { id: 'RES-004', name: 'Relief Drone DR-9',  type: 'Drone',       status: 'Available', location: 'Control Tower A',    assignedTo: null },
  { id: 'RES-005', name: 'Ambulance Unit 07',  type: 'Ambulance',   status: 'Deployed',  location: 'Marina Zone',         assignedTo: 'INC-040' },
  { id: 'RES-006', name: 'Water Tanker T-12',  type: 'Water Supply',status: 'Available', location: 'Chembarambakkam',     assignedTo: null },
  { id: 'RES-007', name: 'Medical Camp D',     type: 'Medical',     status: 'Active',    location: 'Ooty GH',            assignedTo: 'INC-039' },
];

const AI_RECOMMENDATIONS = {
  'INC-041': ['RES-001', 'RES-002'],
  'INC-040': ['RES-003', 'RES-004'],
  'INC-039': ['RES-002'],
  'INC-037': ['RES-001', 'RES-006'],
};

const SB = { Critical: 'badge-red', High: 'badge-amber', Medium: 'badge-blue', Low: 'badge-green' };
const RS = { Available: '#10b981', Standby: '#f59e0b', Deployed: '#ef4444', Active: '#3b82f6' };
const TYPE_ICON = { Watercraft:'🚤', Ambulance:'🚑', 'Rescue Team':'👷', Drone:'🚁', 'Water Supply':'💧', Medical:'🏥', Other:'📦' };

export default function SmartDispatch() {
  const [resources, setResources]     = useState(INIT_RESOURCES);
  const [selected, setSelected]       = useState(INCIDENTS[1]);
  const [dispatching, setDispatching] = useState({});
  const [log, setLog]                 = useState([
    { time: '20:41', msg: 'Ambulance Unit 07 deployed → INC-040 (Marina Coastal)', type: 'success' },
    { time: '19:52', msg: 'Medical Camp D assigned → INC-039 (Coonoor Road)', type: 'success' },
  ]);

  const dispatch = async (res) => {
    if (!selected) return;
    setDispatching(d => ({ ...d, [res.id]: true }));
    await new Promise(r => setTimeout(r, 1200));
    setResources(arr =>
      arr.map(r => r.id === res.id
        ? { ...r, status: 'Deployed', assignedTo: selected.id }
        : r)
    );
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setLog(l => [
      { time: now, msg: `${res.name} deployed → ${selected.id} (${selected.location})`, type: 'success' },
      ...l,
    ]);
    setDispatching(d => ({ ...d, [res.id]: false }));
  };

  const recall = (res) => {
    setResources(arr =>
      arr.map(r => r.id === res.id ? { ...r, status: 'Available', assignedTo: null } : r)
    );
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setLog(l => [
      { time: now, msg: `${res.name} recalled → returned to base`, type: 'warning' },
      ...l,
    ]);
  };

  const aiRecs = selected ? (AI_RECOMMENDATIONS[selected.id] || []) : [];
  const availableResources = resources.filter(r => r.assignedTo !== selected?.id);

  return (
    <div className="fade-up">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="page-title">Smart Dispatch</div>
          <div className="page-sub">AI-guided resource assignment · real-time deployment tracking</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, padding: '6px 14px' }}>
            <div className="dot-pulse" style={{ width: 6, height: 6 }}></div>
            <span style={{ fontSize: '0.75rem', color: 'var(--green)', fontWeight: 700 }}>LIVE DISPATCH MODE</span>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
        {[
          { label: 'Active Incidents',  val: INCIDENTS.length,                                          icon: '🚨', color: 'var(--red)' },
          { label: 'Available Assets',  val: resources.filter(r => r.status === 'Available').length,    icon: '✅', color: 'var(--green)' },
          { label: 'Deployed',          val: resources.filter(r => r.status === 'Deployed').length,     icon: '📡', color: 'var(--amber)' },
          { label: 'Total Resources',   val: resources.length,                                          icon: '📦', color: 'var(--blue)' },
        ].map(k => (
          <div key={k.label} className="kpi" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px' }}>
            <div style={{ fontSize: '1.6rem' }}>{k.icon}</div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.val}</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginTop: 3, fontWeight: 700, textTransform: 'uppercase' }}>{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-12" style={{ alignItems: 'start' }}>

        {/* ── Incident selector ── */}
        <div className="col-3 card" style={{ height: '100%' }}>
          <div className="card-header">
            <div className="card-title">🚨 Incidents</div>
            <span className="badge badge-red">{INCIDENTS.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {INCIDENTS.sort((a,b) => a.priority - b.priority).map(inc => (
              <div
                key={inc.id}
                onClick={() => setSelected(inc)}
                style={{
                  padding: '14px 16px',
                  cursor: 'pointer',
                  borderBottom: '1px solid var(--border2)',
                  borderLeft: `4px solid ${selected?.id === inc.id ? 'var(--blue)' : 'transparent'}`,
                  background: selected?.id === inc.id ? 'rgba(59,130,246,0.06)' : 'transparent',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--blue)', fontWeight: 700 }}>{inc.id}</span>
                  <span className={`badge ${SB[inc.severity]}`}>{inc.severity}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text)' }}>{inc.type}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--dim)', marginTop: 3 }}>
                  📍 {inc.location}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>
                  👥 {inc.affected.toLocaleString()} affected
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Resource dispatch panel ── */}
        <div className="col-6 card">
          <div className="card-header">
            <div className="card-title">🚁 Deploy Resources</div>
            {selected && (
              <span style={{ fontSize: '0.78rem', color: 'var(--dim)' }}>
                Target: <span className="mono" style={{ color: 'var(--blue)', fontWeight: 700 }}>{selected.id}</span>
              </span>
            )}
          </div>
          <div className="card-body">
            {selected ? (
              <>
                {/* AI recommendation banner */}
                {aiRecs.length > 0 && (
                  <div style={{
                    background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.25)',
                    borderRadius: 10, padding: '12px 16px', marginBottom: 18, display: 'flex', gap: 12, alignItems: 'flex-start'
                  }}>
                    <div style={{ fontSize: '1.4rem' }}>🧠</div>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#c4b5fd', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                        AI Recommendation
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                        For <strong style={{ color: 'var(--text)' }}>{selected.type}</strong> affecting{' '}
                        <strong style={{ color: 'var(--text)' }}>{selected.affected.toLocaleString()} people</strong>
                        , the AI recommends deploying:{' '}
                        <span style={{ color: '#c4b5fd', fontWeight: 600 }}>
                          {aiRecs.map(id => resources.find(r => r.id === id)?.name).filter(Boolean).join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Resource</th><th>Type</th><th>Location</th><th>Status</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availableResources.map(res => {
                      const isRec = aiRecs.includes(res.id);
                      const isDeployed = res.status === 'Deployed';
                      return (
                        <tr key={res.id} style={isRec ? { background: 'rgba(139,92,246,0.04)' } : {}}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ fontSize: '1.1rem' }}>{TYPE_ICON[res.type] || '📦'}</span>
                              <div>
                                <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.85rem' }}>{res.name}</div>
                                {isRec && <div style={{ fontSize: '0.62rem', color: '#a78bfa', fontWeight: 700 }}>★ AI Recommended</div>}
                              </div>
                            </div>
                          </td>
                          <td><span className="tag">{res.type}</span></td>
                          <td style={{ fontSize: '0.75rem', color: 'var(--dim)' }}>{res.location}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                              <div style={{ width: 7, height: 7, borderRadius: '50%', background: RS[res.status] || 'var(--dim)', flexShrink: 0 }}></div>
                              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: RS[res.status] }}>{res.status}</span>
                            </div>
                          </td>
                          <td>
                            {isDeployed ? (
                              <button className="btn btn-sm btn-outline" onClick={() => recall(res)}>Recall</button>
                            ) : (
                              <button
                                className="btn btn-sm btn-primary"
                                disabled={dispatching[res.id] || res.status === 'Active'}
                                onClick={() => dispatch(res)}
                              >
                                {dispatching[res.id]
                                  ? <span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>⟳</span>
                                  : 'Deploy →'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200, opacity: 0.4 }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>🎯</div>
                <div style={{ fontSize: '0.9rem' }}>Select an incident to assign resources</div>
              </div>
            )}
          </div>
        </div>

        {/* ── Dispatch Log ── */}
        <div className="col-3 card">
          <div className="card-header">
            <div className="card-title">📋 Dispatch Log</div>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {log.map((entry, i) => (
              <div key={i} style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: entry.type === 'success' ? 'rgba(16,185,129,0.06)' : 'rgba(245,158,11,0.06)',
                border: `1px solid ${entry.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}`,
              }}>
                <div style={{ fontSize: '0.62rem', fontFamily: 'var(--mono)', color: 'var(--dim)', marginBottom: 4 }}>{entry.time}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>{entry.msg}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.3s ease forwards; }
      `}</style>
    </div>
  );
}
