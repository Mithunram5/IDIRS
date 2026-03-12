import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const incidentTrend = [
  {day:'Mon', incidents:4}, {day:'Tue', incidents:7}, {day:'Wed', incidents:5},
  {day:'Thu', incidents:9}, {day:'Fri', incidents:6}, {day:'Sat', incidents:12}, {day:'Sun', incidents:8},
];

const responseTime = [
  {hour:'06:00', time:14}, {hour:'08:00', time:22}, {hour:'10:00', time:18},
  {hour:'12:00', time:31}, {hour:'14:00', time:27}, {hour:'16:00', time:19}, {hour:'18:00', time:25},
];

const RECENT_INCIDENTS = [
  { id:'INC-041', type:'Flash Flood', location:'Adyar Basin, Chennai', severity:'High', status:'Active', time:'14m ago' },
  { id:'INC-040', type:'Cyclone Warning', location:'Marina Coastal', severity:'Critical', status:'Active', time:'32m ago' },
  { id:'INC-039', type:'Landslide', location:'Nilgiris, Ooty', severity:'Medium', status:'Monitoring', time:'1h ago' },
  { id:'INC-038', type:'Urban Flooding', location:'Tambaram, Chennai', severity:'Low', status:'Resolved', time:'3h ago' },
  { id:'INC-037', type:'Dam Overflow', location:'Chembarambakkam', severity:'High', status:'Monitoring', time:'5h ago' },
];

const SEVERITY_BADGE = {
  Critical:'badge-red', High:'badge-amber', Medium:'badge-blue', Low:'badge-green'
};
const STATUS_BADGE = {
  Active:'badge-red', Monitoring:'badge-amber', Resolved:'badge-green'
};

const WEATHER = [
  { label:'Rainfall (24h)', val:'167mm', icon:'🌧️', color:'var(--blue)' },
  { label:'Wind Speed', val:'62 km/h', icon:'💨', color:'var(--cyan)' },
  { label:'Humidity', val:'94%', icon:'💧', color:'var(--purple)' },
  { label:'Temperature', val:'28°C', icon:'🌡️', color:'var(--amber)' },
];

export default function Dashboard() {
  const [exporting, setExporting] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (msg, type='info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      addToast('Daily Operations Report generated successfully.', 'success');
    }, 1500);
  };

  return (
    <div className="fade-up relative">
      <div className="page-header flex justify-between items-center">
        <div>
          <div className="page-title">Operations Dashboard</div>
          <div className="page-sub">Real-time overview · Government Research Data Management Platform</div>
        </div>
        <button className="btn btn-outline" onClick={handleExport} disabled={exporting}>
          {exporting ? '⏳ Generating...' : '📄 Export Daily Report'}
        </button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi red">
          <div className="kpi-icon red">⚠️</div>
          <div className="kpi-label">Active Incidents</div>
          <div className="kpi-value">02</div>
          <div className="kpi-sub">↑ 1 from yesterday</div>
        </div>
        <div className="kpi amber">
          <div className="kpi-icon amber">🏘️</div>
          <div className="kpi-label">High Risk Wards</div>
          <div className="kpi-value">14</div>
          <div className="kpi-sub">Across 4 districts</div>
        </div>
        <div className="kpi green">
          <div className="kpi-icon green">🏠</div>
          <div className="kpi-label">Shelters Active</div>
          <div className="kpi-value">38</div>
          <div className="kpi-sub">62% average capacity</div>
        </div>
        <div className="kpi blue">
          <div className="kpi-icon blue">🚑</div>
          <div className="kpi-label">Resources Deployed</div>
          <div className="kpi-value">127</div>
          <div className="kpi-sub">Teams + vehicles</div>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid-12">

        {/* Incident trend chart */}
        <div className="col-8 card">
          <div className="card-header">
            <div className="card-title">📈 Incident Activity (7 Days)</div>
            <div style={{display:'flex',gap:8}}>
              <span className="tag">Weekly</span>
            </div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={incidentTrend}>
                <defs>
                  <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false}/>
                <XAxis dataKey="day" tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{background:'#1e293b',border:'1px solid rgba(51,65,85,0.6)',borderRadius:8,color:'#f8fafc',fontSize:13}}/>
                <Area type="monotone" dataKey="incidents" stroke="#3b82f6" strokeWidth={2.5} fill="url(#incGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weather widget */}
        <div className="col-4 card">
          <div className="card-header">
            <div className="card-title">🌦️ Live Weather</div>
            <span className="badge badge-amber">Monsoon</span>
          </div>
          <div className="card-body">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              {WEATHER.map(w => (
                <div key={w.label} style={{background:'var(--bg)',border:'1px solid var(--border2)',borderRadius:10,padding:'16px 14px',display:'flex',flexDirection:'column',justifyContent:'center',height:'110px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                    <span style={{fontSize:'1.4rem'}}>{w.icon}</span>
                    <span style={{fontSize:'1.1rem',fontWeight:800,color:w.color,fontFamily:'var(--mono)'}}>{w.val}</span>
                  </div>
                  <div style={{fontSize:'0.68rem',color:'var(--dim)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em'}}>{w.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Incidents Table */}
        <div className="col-8 card">
          <div className="card-header">
            <div className="card-title">⚠️ Recent Incidents</div>
            <a href="/incidents" style={{fontSize:'0.78rem',color:'var(--blue)',textDecoration:'none',fontWeight:600}}>View All →</a>
          </div>
          <div className="card-body p-0">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th><th>Type</th><th>Location</th><th>Severity</th><th>Status</th><th>Time</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_INCIDENTS.map(inc => (
                  <tr key={inc.id}>
                    <td><span className="mono" style={{color:'var(--blue)',fontWeight:600,fontSize:'0.8rem'}}>{inc.id}</span></td>
                    <td><strong>{inc.type}</strong></td>
                    <td>{inc.location}</td>
                    <td><span className={`badge ${SEVERITY_BADGE[inc.severity]}`}>{inc.severity}</span></td>
                    <td><span className={`badge ${STATUS_BADGE[inc.status]}`}>{inc.status}</span></td>
                    <td style={{color:'var(--dim)',fontSize:'0.78rem'}}>{inc.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Response time chart */}
        <div className="col-4 card">
          <div className="card-header">
            <div className="card-title">⏱️ Avg Response Time</div>
            <span style={{fontSize:'0.72rem',color:'var(--dim)'}}>today</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={responseTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false}/>
                <XAxis dataKey="hour" tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false} unit="m"/>
                <Tooltip contentStyle={{background:'#1e293b',border:'1px solid rgba(51,65,85,0.6)',borderRadius:8,color:'#f8fafc',fontSize:13}}/>
                <Line type="monotone" dataKey="time" stroke="#10b981" strokeWidth={2.5} dot={false}/>
              </LineChart>
            </ResponsiveContainer>

            <div className="divider"></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <div style={{textAlign:'center'}}>
                <div className="mono" style={{fontSize:'1.4rem',fontWeight:900,color:'var(--green)'}}>22m</div>
                <div style={{fontSize:'0.68rem',color:'var(--dim)',marginTop:3}}>Avg Today</div>
              </div>
              <div style={{textAlign:'center'}}>
                <div className="mono" style={{fontSize:'1.4rem',fontWeight:900,color:'var(--blue)'}}>14m</div>
                <div style={{fontSize:'0.68rem',color:'var(--dim)',marginTop:3}}>Best Today</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            <div style={{fontSize:'1.2rem'}}>{t.type === 'success' ? '✅' : 'ℹ️'}</div>
            <div style={{fontSize:'0.85rem',fontWeight:500}}>{t.msg}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
