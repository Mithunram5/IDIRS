import React, { useState, useRef } from 'react';

/* ── Mock API Connections ── */
const INIT_CONNECTIONS = [
  {
    id: 'api-001',
    name: 'IMD Weather API',
    type: 'Meteorological',
    endpoint: 'https://api.imd.gov.in/v2/weather',
    lastSync: '2 mins ago',
    status: 'Connected',
    records: '1,240',
    icon: '🌦️',
  },
  {
    id: 'api-002',
    name: 'ISRO Satellite Feed',
    type: 'Geospatial',
    endpoint: 'https://bhuvan.nrsc.gov.in/api/feed',
    lastSync: '15 mins ago',
    status: 'Connected',
    records: '342',
    icon: '🛰️',
  },
  {
    id: 'api-003',
    name: 'National River Gauge',
    type: 'Hydrological',
    endpoint: 'https://cwc.gov.in/api/gauges',
    lastSync: '2 hours ago',
    status: 'Error',
    records: '—',
    icon: '🌊',
  },
  {
    id: 'api-004',
    name: 'Traffic Cameras (City)',
    type: 'Infrastructure',
    endpoint: 'https://trafficcam.chennaicity.gov.in/api',
    lastSync: '1 min ago',
    status: 'Connected',
    records: '89',
    icon: '📷',
  },
  {
    id: 'api-005',
    name: 'NDMA Alert Feed',
    type: 'Emergency Alerts',
    endpoint: 'https://ndma.gov.in/api/alerts',
    lastSync: '8 mins ago',
    status: 'Connected',
    records: '17',
    icon: '🚨',
  },
  {
    id: 'api-006',
    name: 'Census GIS Layers',
    type: 'Demographic',
    endpoint: 'https://censusindia.gov.in/api/gis',
    lastSync: '1 day ago',
    status: 'Syncing',
    records: '2,841',
    icon: '👥',
  },
];

/* ── Mock uploaded datasets ── */
const INIT_DATASETS = [
  { id: 'ds-001', name: 'flood_risk_zones_Chennai.geojson', type: 'GeoJSON', size: '2.4 MB', rows: '—', uploaded: '2026-03-10', status: 'Processed' },
  { id: 'ds-002', name: 'district_population_2025.csv',    type: 'CSV',     size: '450 KB', rows: '38',  uploaded: '2026-03-09', status: 'Processed' },
  { id: 'ds-003', name: 'historical_disasters_TN.xlsx',    type: 'XLSX',    size: '1.1 MB', rows: '847', uploaded: '2026-03-08', status: 'Processed' },
];

const STATUS_STYLE = {
  Connected: { dot: 'var(--green)', text: '#6ee7b7', bg: 'rgba(16,185,129,0.08)' },
  Error:     { dot: 'var(--red)',   text: '#fca5a5', bg: 'rgba(239,68,68,0.08)' },
  Syncing:   { dot: 'var(--amber)', text: '#fde68a', bg: 'rgba(245,158,11,0.08)' },
};

export default function DataIngestion() {
  const [connections, setConnections] = useState(INIT_CONNECTIONS);
  const [datasets, setDatasets]     = useState(INIT_DATASETS);
  const [dragging, setDragging]     = useState(false);
  const [syncing, setSyncing]       = useState({});
  const [toast, setToast]           = useState(null);
  const fileRef = useRef();

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const triggerSync = async (id) => {
    setSyncing(s => ({ ...s, [id]: true }));
    await new Promise(r => setTimeout(r, 1800));
    setConnections(arr =>
      arr.map(c =>
        c.id === id
          ? { ...c, lastSync: 'just now', status: 'Connected' }
          : c
      )
    );
    setSyncing(s => ({ ...s, [id]: false }));
    showToast('Connection synced successfully.', 'success');
  };

  const disconnect = (id) => {
    setConnections(arr => arr.filter(c => c.id !== id));
    showToast('API connection removed.', 'warning');
  };

  const handleFiles = (files) => {
    Array.from(files).forEach(f => {
      const ext = f.name.split('.').pop().toLowerCase();
      const allowed = ['geojson', 'shp', 'csv', 'xlsx', 'json'];
      if (!allowed.includes(ext)) {
        showToast(`Unsupported format: .${ext}`, 'error');
        return;
      }
      const entry = {
        id: `ds-${Date.now()}`,
        name: f.name,
        type: ext.toUpperCase(),
        size: `${(f.size / 1024).toFixed(0)} KB`,
        rows: '—',
        uploaded: new Date().toISOString().slice(0, 10),
        status: 'Processing',
      };
      setDatasets(arr => [entry, ...arr]);
      setTimeout(() => {
        setDatasets(arr =>
          arr.map(d => d.id === entry.id ? { ...d, status: 'Processed' } : d)
        );
        showToast(`${f.name} processed successfully.`, 'success');
      }, 2000);
    });
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="fade-up">
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="page-title">Data Ingestion</div>
          <div className="page-sub">Manage live API feeds, satellite connections, and dataset uploads</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-outline" onClick={() => showToast('Refreshing all connections…')}>
            🔄 Refresh All
          </button>
          <button className="btn btn-primary" onClick={() => showToast('Add Connection form coming soon.')}>
            ＋ Add API Source
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
        {[
          { label: 'Total Sources',    val: connections.length,                              icon: '📡', color: 'var(--blue)' },
          { label: 'Connected',        val: connections.filter(c => c.status==='Connected').length, icon: '✅', color: 'var(--green)' },
          { label: 'Errors',           val: connections.filter(c => c.status==='Error').length,     icon: '❌', color: 'var(--red)' },
          { label: 'Datasets Uploaded',val: datasets.length,                                 icon: '📂', color: 'var(--amber)' },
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

        {/* ── Active API Connections ── */}
        <div className="col-8 card">
          <div className="card-header">
            <div className="card-title">📡 Active API Connections</div>
            <span className="tag">{connections.length} sources</span>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Type</th>
                  <th>Last Sync</th>
                  <th>Records</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {connections.map(c => {
                  const st = STATUS_STYLE[c.status] || STATUS_STYLE.Connected;
                  return (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ fontSize: '1.3rem', lineHeight: 1 }}>{c.icon}</div>
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.875rem' }}>{c.name}</div>
                            <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginTop: 2, fontFamily: 'var(--mono)' }}>{c.endpoint}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="tag">{c.type}</span></td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--dim)' }}>{c.lastSync}</td>
                      <td className="mono" style={{ fontWeight: 700, fontSize: '0.85rem' }}>{c.records}</td>
                      <td>
                        <div style={{
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                          background: st.bg, padding: '4px 10px', borderRadius: 20,
                          fontSize: '0.72rem', fontWeight: 700
                        }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: st.dot, flexShrink: 0,
                            ...(c.status === 'Syncing' ? { animation: 'pulse 1.2s infinite' } : {}) }}></div>
                          <span style={{ color: st.text }}>{c.status}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            className="btn btn-sm btn-outline btn-icon"
                            title="Sync Now"
                            onClick={() => triggerSync(c.id)}
                            disabled={syncing[c.id]}
                          >
                            <span style={ syncing[c.id] ? { display:'inline-block', animation:'spin 0.8s linear infinite' } : {} }>🔄</span>
                          </button>
                          <button
                            className="btn btn-sm btn-ghost btn-icon text-red"
                            title="Remove"
                            onClick={() => disconnect(c.id)}
                          >✕</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Upload GIS / CSV ── */}
        <div className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">📂 Upload GIS / CSV Datasets</div>
            </div>
            <div className="card-body">
              {/* Drop zone */}
              <div
                onDragOver={e => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => fileRef.current.click()}
                style={{
                  border: dragging ? '2px dashed var(--blue)' : '2px dashed var(--border)',
                  borderRadius: 12,
                  padding: '36px 20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: dragging ? 'rgba(59,130,246,0.05)' : 'rgba(255,255,255,0.01)',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>📥</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', marginBottom: 6 }}>
                  Drag and drop files here
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--dim)', lineHeight: 1.7 }}>
                  or click to browse<br />
                  <span style={{ color: 'var(--blue)', fontWeight: 600 }}>.geojson · .shp · .csv · .xlsx</span>
                </div>
              </div>
              <input
                ref={fileRef}
                type="file"
                hidden
                multiple
                accept=".geojson,.shp,.csv,.xlsx,.json"
                onChange={e => handleFiles(e.target.files)}
              />
            </div>
          </div>

          {/* Quick data source stats */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">⚡ Data Health</div>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Weather Data', freshness: 98, color: 'var(--green)' },
                { label: 'Satellite Feed', freshness: 76, color: 'var(--amber)' },
                { label: 'River Gauges', freshness: 12, color: 'var(--red)' },
                { label: 'Traffic Data', freshness: 99, color: 'var(--green)' },
              ].map(d => (
                <div key={d.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 5 }}>
                    <span style={{ color: 'var(--muted)', fontWeight: 600 }}>{d.label}</span>
                    <span style={{ color: d.color, fontWeight: 700, fontFamily: 'var(--mono)' }}>{d.freshness}%</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: 'var(--surface2)' }}>
                    <div style={{ width: `${d.freshness}%`, height: '100%', borderRadius: 3, background: d.color, transition: 'width 0.5s' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>{/* end col-4 */}

      </div>{/* end grid-12 */}



      {/* ── Uploaded Datasets Table ── full width below the grid */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <div className="card-title">🗃️ Uploaded Datasets</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="tag">{datasets.length} files</span>
            <button className="btn btn-sm btn-outline" onClick={() => fileRef.current.click()}>+ Upload File</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>File Name</th>
                <th style={{ width: '10%' }}>Format</th>
                <th style={{ width: '10%' }}>Size</th>
                <th style={{ width: '15%' }}>Rows / Features</th>
                <th style={{ width: '15%' }}>Uploaded</th>
                <th style={{ width: '10%' }}>Status</th>
                <th style={{ width: '10%' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {datasets.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--dim)', fontSize: '0.85rem' }}>No datasets uploaded yet.</td></tr>
              )}
              {datasets.map(d => (
                <tr key={d.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: '1.3rem', lineHeight: 1 }}>
                        {d.type === 'CSV' ? '📊' : d.type === 'XLSX' ? '📑' : '🗺️'}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.875rem' }}>{d.name}</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--dim)', marginTop: 1 }}>Uploaded on {d.uploaded}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">{d.type}</span></td>
                  <td className="mono" style={{ fontSize: '0.82rem' }}>{d.size}</td>
                  <td className="mono" style={{ fontWeight: 700 }}>{d.rows}</td>
                  <td style={{ fontSize: '0.78rem', color: 'var(--dim)' }}>{d.uploaded}</td>
                  <td>
                    <span className={`badge ${d.status === 'Processed' ? 'badge-green' : 'badge-amber'}`}>
                      {d.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-sm btn-outline btn-icon" title="Preview">👁️</button>
                      <button
                        className="btn btn-sm btn-ghost btn-icon text-red"
                        title="Delete"
                        onClick={() => setDatasets(arr => arr.filter(x => x.id !== d.id))}
                      >✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type}`}>
            <div style={{ fontSize: '1.2rem' }}>{toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : '⚠️'}</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{toast.msg}</div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.3s ease forwards; }
      `}</style>
    </div>
  );
}
