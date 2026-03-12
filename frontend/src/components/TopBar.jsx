import React, { useState, useEffect } from 'react';

export default function TopBar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(id); }, []);

  const fmt = t => t.toLocaleString('en-IN', { weekday:'short', year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit' });

  return (
    <div className="topbar">
      <span className="mono" style={{fontSize:'0.78rem',color:'var(--dim)'}}>{fmt(time)}</span>
      <div className="topbar-sep"></div>
      <div className="topbar-chip">
        <span>📍</span> Chennai, Tamil Nadu
      </div>
      <div className="topbar-chip">
        <span>🌧️</span> Monsoon Season Active
      </div>

      <div className="topbar-right">
        <div className="topbar-chip" style={{cursor:'pointer'}}>
          🔴 <span style={{color:'#fca5a5',fontWeight:700}}>2 Active Incidents</span>
        </div>
        <div className="topbar-alert-btn">
          🔔
          <div className="topbar-alert-badge">3</div>
        </div>
        <div className="topbar-chip" style={{gap:8}}>
          <div style={{width:26,height:26,borderRadius:6,background:'linear-gradient(135deg,#1d4ed8,#0891b2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.75rem'}}>RO</div>
          <span>Research Officer</span>
        </div>
      </div>
    </div>
  );
}
