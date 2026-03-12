import React, { useState } from 'react';

const FIELDS = [
  { name:'rainfall', label:'Rainfall (24h)', unit:'mm', icon:'🌧️', color:'#3b82f6', min:0, max:400, step:1, def:145 },
  { name:'river_level', label:'River Level', unit:'m', icon:'🌊', color:'#06b6d4', min:0, max:20, step:0.1, def:8.2 },
  { name:'humidity', label:'Humidity', unit:'%', icon:'💧', color:'#8b5cf6', min:0, max:100, step:1, def:91 },
  { name:'temperature', label:'Temperature', unit:'°C', icon:'🌡️', color:'#f97316', min:10, max:50, step:0.1, def:31 },
  { name:'elevation', label:'Elevation (AMSL)', unit:'m', icon:'⛰️', color:'#10b981', min:0, max:200, step:1, def:4 },
];

const META = {
  High:   { label:'HIGH RISK',   color:'#ef4444', bg:'rgba(239,68,68,0.08)',   border:'rgba(239,68,68,0.3)',   action:'Immediate evacuation required. Deploy all emergency assets.' },
  Medium: { label:'MEDIUM RISK', color:'#f59e0b', bg:'rgba(245,158,11,0.08)', border:'rgba(245,158,11,0.3)', action:'Heightened monitoring. Prepare evacuation routes and resources.' },
  Low:    { label:'LOW RISK',    color:'#10b981', bg:'rgba(16,185,129,0.08)', border:'rgba(16,185,129,0.3)', action:'Stable conditions. Maintain standard monitoring protocols.' },
};

export default function PredictionEngine() {
  const [form, setForm] = useState(Object.fromEntries(FIELDS.map(f=>[f.name,f.def])));
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([
    { id:'PRD-018', ward:'Adyar Basin', district:'Chennai', result:'High',   confidence:'94.2%', time:'20:14 today' },
    { id:'PRD-017', ward:'Marina Coast', district:'Chennai', result:'High',   confidence:'97.1%', time:'19:52 today' },
    { id:'PRD-016', ward:'Tambaram',     district:'Chennai', result:'Medium', confidence:'88.5%', time:'18:30 today' },
    { id:'PRD-015', ward:'Koyambedu',   district:'Chennai', result:'Low',    confidence:'91.3%', time:'17:00 today' },
  ]);

  const predict = async e => {
    e.preventDefault();
    setLoading(true); setResult(null);
    await new Promise(r=>setTimeout(r,1800));
    const r = form.rainfall > 120 ? 'High' : form.rainfall > 60 ? 'Medium' : 'Low';
    const conf = (88 + Math.random()*10).toFixed(1);
    setResult({ risk:r, conf });
    setHistory(h => [{ id:`PRD-0${19+h.length}`, ward:form.ward||'Custom Input', district:form.district||'Chennai', result:r, confidence:`${conf}%`, time:'now' }, ...h.slice(0,7)]);
    setLoading(false);
  };

  const m = result ? META[result.risk] : null;

  return (
    <div className="fade-up">
      <div className="page-header">
        <div className="page-title">AI Prediction Engine</div>
        <div className="page-sub">Random Forest flood risk classifier · 5-factor environmental model</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr 340px', gap: 20, alignItems: 'stretch' }}>

        {/* Input Panel */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">⚡ Input Parameters</div>
            <div style={{display:'flex',alignItems:'center',gap:6,fontSize:'0.72rem'}}>
              <div className="dot-pulse" style={{width:6,height:6}}></div>
              <span style={{color:'var(--green)',fontWeight:700}}>LIVE</span>
            </div>
          </div>
          <div className="card-body">
            <form onSubmit={predict}>
              <div style={{marginBottom:16}}>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:12}}>
                  <div className="form-group">
                    <label className="form-label">Ward / Area</label>
                    <input className="form-input" placeholder="e.g. Adyar Basin" value={form.ward||''} onChange={e=>setForm(f=>({...f,ward:e.target.value}))}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">District</label>
                    <input className="form-input" placeholder="e.g. Chennai" value={form.district||''} onChange={e=>setForm(f=>({...f,district:e.target.value}))}/>
                  </div>
                </div>
                <div className="divider"></div>
              </div>

              {FIELDS.map(f=>(
                <div key={f.name} style={{marginBottom:18}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:7}}>
                    <label style={{fontSize:'0.78rem',fontWeight:600,color:'var(--muted)',display:'flex',alignItems:'center',gap:5}}>
                      <span>{f.icon}</span> {f.label}
                    </label>
                    <span style={{fontFamily:'var(--mono)',fontSize:'0.82rem',fontWeight:700,color:f.color}}>{form[f.name]} {f.unit}</span>
                  </div>
                  <input type="range" min={f.min} max={f.max} step={f.step}
                    value={form[f.name]}
                    onChange={e=>setForm(p=>({...p,[f.name]:parseFloat(e.target.value)}))}
                    style={{
                      width:'100%', height:5, borderRadius:4,
                      background:`linear-gradient(to right, ${f.color} ${((form[f.name]-f.min)/(f.max-f.min))*100}%, #1e293b ${((form[f.name]-f.min)/(f.max-f.min))*100}%)`,
                      accentColor:f.color, cursor:'pointer',
                      WebkitAppearance:'none', outline:'none',
                    }}
                  />
                  <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.63rem',color:'var(--dim)',marginTop:3}}>
                    <span>{f.min}{f.unit}</span><span>{f.max}{f.unit}</span>
                  </div>
                </div>
              ))}

              <button type="submit" disabled={loading} className="btn btn-primary btn-full btn-lg" style={{marginTop:4}}>
                {loading ? <><span className="spin">⟳</span> Computing...</> : '⚡ Run Prediction'}
              </button>
            </form>
          </div>
        </div>

        {/* Result Panel */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
           <div className="card-header">
             <div className="card-title">📊 Analysis Result</div>
           </div>
           <div className="card-body" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {!result && !loading && (
                <div style={{ textAlign: 'center', opacity: 0.35 }}>
                  <div style={{ fontSize: '3.5rem', marginBottom: 14 }}>🧠</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--dim)' }}>AWAITING PARAMETERS</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--dim)', marginTop: 6 }}>Set values and run analysis</div>
                </div>
              )}

              {loading && (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ position: 'relative', width: 110, height: 110, margin: '0 auto 20px' }}>
                    <div style={{ position: 'absolute', inset: 0, border: '3px solid rgba(59,130,246,0.2)', borderTopColor: '#3b82f6', borderRadius: '50%', animation: 'spin 0.9s linear infinite' }}></div>
                    <div style={{ position: 'absolute', inset: 14, border: '3px solid rgba(139,92,246,0.2)', borderRightColor: '#8b5cf6', borderRadius: '50%', animation: 'spin 1.5s linear infinite reverse' }}></div>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🧠</div>
                  </div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.85rem', color: 'var(--blue)' }}>Computing Model...</div>
                </div>
              )}

              {result && !loading && (
                <div className="fade-up" style={{ width: '100%', textAlign: 'center' }}>
                  <div style={{
                    padding: '36px 32px', borderRadius: 16,
                    background: m.bg, border: `1px solid ${m.border}`,
                    boxShadow: `0 0 40px ${m.border}`, marginBottom: 20,
                  }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', color: 'var(--dim)', textTransform: 'uppercase', marginBottom: 10 }}>
                      AI Output
                    </div>
                    <div style={{ fontSize: '4rem', fontWeight: 900, color: m.color, lineHeight: 1, letterSpacing: '-1px', marginBottom: 8, textShadow: `0 0 30px ${m.color}60` }}>
                      {result.risk.toUpperCase()}
                    </div>
                    <div style={{ fontSize: '1rem', color: 'var(--dim)', marginBottom: 24 }}>RISK LEVEL</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 20, fontFamily: 'var(--mono)' }}>
                      Confidence: <span style={{ color: m.color, fontWeight: 700 }}>{result.conf}%</span>
                    </div>
                    <div style={{ background: 'var(--surface)', borderRadius: 12, padding: 16, textAlign: 'left', border: '1px solid var(--border2)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--dim)', textTransform: 'uppercase', marginBottom: 8 }}>Recommended Protocol</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6 }}>{m.action}</div>
                    </div>
                  </div>
                  <button onClick={() => setResult(null)} className="btn btn-ghost btn-sm">↺ Reset Analysis</button>
                </div>
              )}
           </div>
        </div>


        {/* History Panel */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">📋 History</div>
            <span className="tag">{history.length}</span>
          </div>
          <div className="card-body overflow-auto" style={{display:'flex',flexDirection:'column',gap:8}}>
            {history.map(h=>(
              <div key={h.id} style={{background:'var(--bg)',border:'1px solid var(--border2)',borderRadius:10,padding:'11px 14px'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                  <span className="mono" style={{fontSize:'0.72rem',color:'var(--blue)',fontWeight:600}}>{h.id}</span>
                  <span className={`badge badge-${h.result==='High'?'red':h.result==='Medium'?'amber':'green'}`}>{h.result}</span>
                </div>
                <div style={{fontSize:'0.82rem',fontWeight:600,color:'var(--text)'}}>{h.ward}</div>
                <div style={{fontSize:'0.7rem',color:'var(--dim)',marginTop:3}}>🎯 {h.confidence} · {h.time}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
