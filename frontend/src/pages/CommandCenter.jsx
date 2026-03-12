import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';

const ZONES = [
  { id: 1, name: 'Mumbai – Coastal Zone', lat: 19.0760, lng: 72.8777, risk: 'High', pop: 52000, rain: 185 },
  { id: 2, name: 'Chennai – Ward 45', lat: 13.0827, lng: 80.2707, risk: 'High', pop: 14000, rain: 170 },
  { id: 3, name: 'Kolkata – Lowlands', lat: 22.5726, lng: 88.3639, risk: 'Medium', pop: 28000, rain: 95 },
  { id: 4, name: 'Hyderabad – Valley', lat: 17.3850, lng: 78.4867, risk: 'Medium', pop: 19000, rain: 78 },
  { id: 5, name: 'Delhi – Industrial', lat: 28.7041, lng: 77.1025, risk: 'Low', pop: 31000, rain: 32 },
  { id: 6, name: 'Bengaluru – Tech Park', lat: 12.9716, lng: 77.5946, risk: 'Low', pop: 41000, rain: 22 },
];

const ASSETS = [
  { id: 'a1', name: 'Ambulance AMB-04', lat: 19.09, lng: 72.88, color: '#22d3ee' },
  { id: 'a2', name: 'Drone DR-9', lat: 13.10, lng: 80.26, color: '#a78bfa' },
  { id: 'a3', name: 'Shelter Alpha', lat: 22.60, lng: 88.40, color: '#34d399' },
];

const RISK_COLOR = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };
const RISK_RADIUS = { High: 35, Medium: 22, Low: 14 };

const ALERTS = [
  '🔴 CRITICAL — Cyclone formation detected off Bay of Bengal coast. IMD Alert Level 4.',
  '🟠 WARNING — Reservoir overflow imminent at Majalgaon Dam. 94% capacity.',
  '🟡 NOTICE — Flash flood warning for low-lying Sector 7 and 12 warding areas.',
  '🔵 UPDATE — 412 citizens evacuated via Route B. Shelter Alpha approaching 60% capacity.',
  '🟣 AI UPDATE — Model predicts 6-hour forward flood spread into 3 additional wards.',
];

export default function CommandCenter() {
  const [layer, setLayer] = useState('all');
  const [alertIdx, setAlertIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setAlertIdx(i => (i + 1) % ALERTS.length), 6000);
    return () => clearInterval(id);
  }, []);

  const filteredZones = layer === 'assets' ? [] : ZONES;
  const filteredAssets = layer === 'risk' ? [] : ASSETS;

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="page-title">
            <span style={{ fontSize: '1.6rem' }}>🛡️</span>
            Real-Time Command Center
          </div>
          <div className="page-subtitle">AI-integrated disaster intelligence · geospatial coordination · live asset tracking</div>
        </div>
        <button className="btn btn-red">
          <span>📡</span> Declare Emergency Alert
        </button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card red">
          <div className="kpi-icon red">⚠️</div>
          <div className="kpi-label">Critical Zones</div>
          <div className="kpi-value" style={{ color: '#fca5a5' }}>02</div>
          <div className="kpi-sub">Active evacuation in progress</div>
        </div>
        <div className="kpi-card blue">
          <div className="kpi-icon blue">🌧️</div>
          <div className="kpi-label">Peak Rainfall</div>
          <div className="kpi-value" style={{ color: '#93c5fd' }}>185<span style={{fontSize:'1rem',fontWeight:400,color:'#475569'}}>mm</span></div>
          <div className="kpi-sub">Mumbai coastal recording</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-icon green">🏠</div>
          <div className="kpi-label">Evacuated</div>
          <div className="kpi-value" style={{ color: '#6ee7b7' }}>14,392</div>
          <div className="kpi-sub">Citizens moved to shelters</div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-icon amber">🚑</div>
          <div className="kpi-label">Rescue Teams</div>
          <div className="kpi-value" style={{ color: '#fde68a' }}>42/50</div>
          <div className="kpi-sub">Teams actively deployed</div>
        </div>
      </div>

      {/* Main grid: Map + Sidebar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px' }}>

        {/* Map */}
        <div className="glass" style={{ padding: '20px' }}>
          {/* Map toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ fontWeight: 700, color: '#94a3b8', fontSize: '0.85rem', letterSpacing: '0.05em' }}>🗺️ GEOSPATIAL THREAT MAP</div>
            <div style={{ display: 'flex', gap: '6px', background: '#0f172a', borderRadius: '8px', padding: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
              {['all', 'risk', 'assets'].map(l => (
                <button key={l} onClick={() => setLayer(l)} style={{
                  padding: '5px 14px', borderRadius: '5px', fontSize: '0.72rem', fontWeight: 700, border: 'none',
                  cursor: 'pointer', letterSpacing: '0.07em', textTransform: 'uppercase', transition: 'all 0.2s',
                  background: layer === l ? '#3b82f6' : 'transparent',
                  color: layer === l ? 'white' : '#64748b',
                }}>
                  {l === 'all' ? 'All Layers' : l === 'risk' ? 'Risk Heatmap' : 'Assets'}
                </button>
              ))}
            </div>
          </div>

          <div className="map-container">
            <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }} zoomControl={false}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

              {filteredZones.map(z => (
                <CircleMarker key={z.id} center={[z.lat, z.lng]}
                  pathOptions={{ color: RISK_COLOR[z.risk], fillColor: RISK_COLOR[z.risk], fillOpacity: 0.25, weight: 2 }}
                  radius={RISK_RADIUS[z.risk]}>
                  <Popup>
                    <div style={{ minWidth: 160 }}>
                      <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', color: RISK_COLOR[z.risk], marginBottom: 4, textTransform: 'uppercase' }}>
                        {z.risk} Risk Zone
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 8 }}>{z.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>👥 At risk: <strong style={{ color: '#f1f5f9' }}>{z.pop.toLocaleString()}</strong></div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>🌧️ Rainfall: <strong style={{ color: '#f1f5f9' }}>{z.rain}mm/hr</strong></div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}

              {filteredAssets.map(a => (
                <CircleMarker key={a.id} center={[a.lat, a.lng]}
                  pathOptions={{ color: a.color, fillColor: a.color, fillOpacity: 1, weight: 0 }}
                  radius={7}>
                  <Popup>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{a.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: 4 }}>Status: <strong style={{ color: a.color }}>Active</strong></div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
            <div className="map-vignette"></div>
          </div>

          {/* Ticker */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, background: '#0f172a', borderRadius: 10, padding: '10px 14px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
            <div style={{ background: '#ef4444', color: 'white', fontSize: '0.65rem', fontWeight: 900, padding: '3px 8px', borderRadius: 4, letterSpacing: '0.1em', flexShrink: 0 }}>LIVE</div>
            <div style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap' }}>
              <span key={alertIdx} style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'inline-block', animation: 'fadeIn 0.5s ease' }}>
                {ALERTS[alertIdx]}
              </span>
            </div>
          </div>
        </div>

        {/* Right Sidebar Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Resource Bars */}
          <div className="glass-sm" style={{ padding: '18px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 14 }}>
              🚀 Asset Deployment
            </div>
            {[
              { label: 'Ambulances', pct: 84, color: '#ef4444' },
              { label: 'Rescue Drones', pct: 100, color: '#a78bfa' },
              { label: 'Relief Shelters', pct: 54, color: '#10b981' },
              { label: 'Water Pumps', pct: 68, color: '#3b82f6' },
            ].map(r => (
              <div key={r.label} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 5 }}>
                  <span style={{ color: '#94a3b8' }}>{r.label}</span>
                  <span style={{ color: r.color, fontWeight: 700, fontFamily: 'monospace' }}>{r.pct}%</span>
                </div>
                <div className="prog-track">
                  <div className="prog-fill" style={{ width: `${r.pct}%`, background: r.color }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Priority SOS List */}
          <div className="glass-sm" style={{ padding: '18px', flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 14 }}>
              🆘 Crowd-Source Priority
            </div>
            {[
              { label: 'Bridge collapse at Highway 44', level: 'CRITICAL', color: '#ef4444', time: '2m ago' },
              { label: '80+ elderly stranded – Sector 7', level: 'HIGH', color: '#f59e0b', time: '6m ago' },
              { label: 'Water supply contaminated', level: 'MEDIUM', color: '#f59e0b', time: '14m ago' },
              { label: 'Medical station overwhelmed', level: 'HIGH', color: '#ef4444', time: '21m ago' },
            ].map((s, i) => (
              <div key={i} style={{ background: '#0f172a', border: `1px solid ${s.color}30`, borderLeft: `3px solid ${s.color}`, borderRadius: 8, padding: '10px 12px', marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, color: s.color, letterSpacing: '0.08em' }}>{s.level}</span>
                  <span style={{ fontSize: '0.65rem', color: '#475569' }}>{s.time}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
