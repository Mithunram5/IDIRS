import React, { useState } from 'react';

const INIT = [
  { id:'INC-041', type:'Flash Flood', location:'Adyar Basin', district:'Chennai', severity:'High', status:'Active', reported_by:'Field Officer K. Rajan', description:'Rapid water rise in residential areas. 200+ families stranded.', created:'2026-03-12 20:14', casualties:0, affected:840 },
  { id:'INC-040', type:'Cyclone Warning', location:'Marina Coastal Area', district:'Chennai', severity:'Critical', status:'Active', reported_by:'IMD Station CM-04', description:'Cyclonic formation with 120kmph winds approaching. Storm surge expected.', created:'2026-03-12 19:52', casualties:0, affected:22000 },
  { id:'INC-039', type:'Landslide', location:'Coonoor Road, Nilgiris', district:'Ooty', severity:'Medium', status:'Monitoring', reported_by:'Revenue Inspector', description:'Partial road blockage. 3 vehicles stranded. No casualties.', created:'2026-03-12 18:30', casualties:0, affected:200 },
  { id:'INC-038', type:'Urban Flooding', location:'Tambaram Main Road', district:'Chennai', severity:'Low', status:'Resolved', reported_by:'Citizen Report', description:'Water logging cleared after pump deployment.', created:'2026-03-12 15:10', casualties:0, affected:120 },
  { id:'INC-037', type:'Dam Overflow Risk', location:'Chembarambakkam Lake', district:'Tiruvallur', severity:'High', status:'Monitoring', reported_by:'WRD Engineer', description:'Dam at 94% capacity. Controlled release initiated.', created:'2026-03-12 12:05', casualties:0, affected:8000 },
];

const TYPES = ['Flash Flood','Urban Flooding','Cyclone Warning','Landslide','Dam Overflow Risk','Heatwave','Fire','Earthquake'];
const SEVERITIES = ['Low','Medium','High','Critical'];
const STATUSES = ['Active','Monitoring','Resolved','Closed'];
const DISTRICTS = ['Chennai','Tiruvallur','Kanchipuram','Ooty','Coimbatore','Madurai','Salem'];

const SB = { Critical:'badge-red', High:'badge-amber', Medium:'badge-blue', Low:'badge-green' };
const STB = { Active:'badge-red', Monitoring:'badge-amber', Resolved:'badge-green', Closed:'badge-gray' };

export default function IncidentManager() {
  const [incidents, setIncidents] = useState(INIT);
  const [showModal, setShowModal] = useState(false);
  const [viewDetail, setViewDetail] = useState(null);
  const [filterSev, setFilterSev] = useState('All');
  const [filterStat, setFilterStat] = useState('All');
  const [form, setForm] = useState({ type:'Flash Flood', location:'', district:'Chennai', severity:'Medium', status:'Active', reported_by:'', description:'', casualties:0, affected:0 });

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}));

  const addIncident = e => {
    e.preventDefault();
    const ts = new Date().toLocaleString('en-IN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
    const newInc = { ...form, id:`INC-0${42 + incidents.length}`, created: ts };
    setIncidents(arr => [newInc, ...arr]);
    setShowModal(false);
    setForm({ type:'Flash Flood', location:'', district:'Chennai', severity:'Medium', status:'Active', reported_by:'', description:'', casualties:0, affected:0 });
  };

  const filtered = incidents.filter(i =>
    (filterSev === 'All' || i.severity === filterSev) &&
    (filterStat === 'All' || i.status === filterStat)
  );

  return (
    <div className="fade-up">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:20}}>
        <div>
          <div className="page-title">Incident Manager</div>
          <div className="page-sub">Log, track and manage all disaster incidents</div>
        </div>
        <div style={{display:'flex',gap:10}}>
          <button className="btn btn-outline" onClick={() => alert('Exporting incidents to CSV...')}>📤 Export CSV</button>
          <button className="btn btn-primary" onClick={()=>setShowModal(true)}>＋ Log New Incident</button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="card mb-16" style={{background:'rgba(255,255,255,0.01)'}}>
         <div className="card-body py-12 px-20 flex items-center justify-between" style={{padding:'12px 20px'}}>
            <div style={{display:'flex',gap:20}}>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <span style={{fontSize:'0.72rem',color:'var(--dim)',fontWeight:800,textTransform:'uppercase',letterSpacing:'0.05em'}}>Severity:</span>
                <div style={{display:'flex',gap:4}}>
                  {['All','Critical','High','Medium','Low'].map(s=>(
                    <button key={s} onClick={()=>setFilterSev(s)} className={`btn btn-sm ${filterSev===s?'btn-primary':'btn-ghost'}`} style={{fontSize:'0.7rem',padding:'4px 10px'}}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="topbar-sep"></div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <span style={{fontSize:'0.72rem',color:'var(--dim)',fontWeight:800,textTransform:'uppercase',letterSpacing:'0.05em'}}>Status:</span>
                <div style={{display:'flex',gap:4}}>
                  {['All','Active','Monitoring','Resolved'].map(s=>(
                    <button key={s} onClick={()=>setFilterStat(s)} className={`btn btn-sm ${filterStat===s?'btn-primary':'btn-ghost'}`} style={{fontSize:'0.7rem',padding:'4px 10px'}}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
            <span style={{fontSize:'0.75rem',color:'var(--dim)',fontWeight:700}}>{filtered.length} INCIDENTS LOGGED</span>
         </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '10%' }}>ID</th>
                <th style={{ width: '18%' }}>Incident Type</th>
                <th style={{ width: '22%' }}>Location / District</th>
                <th style={{ width: '12%' }}>Severity</th>
                <th style={{ width: '12%' }}>Status</th>
                <th style={{ width: '10%' }}>Affected</th>
                <th style={{ width: '10%' }}>Logged</th>
                <th style={{ width: '6%' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(inc=>(
                <tr key={inc.id}>
                  <td><span className="mono text-blue" style={{fontWeight:600,fontSize:'0.8rem'}}>{inc.id}</span></td>
                  <td><strong>{inc.type}</strong></td>
                  <td>
                    <div>{inc.location}</div>
                    <div style={{fontSize:'0.72rem',color:'var(--dim)',marginTop:2}}>📍 {inc.district}</div>
                  </td>
                  <td><span className={`badge ${SB[inc.severity]}`}>{inc.severity}</span></td>
                  <td><span className={`badge ${STB[inc.status]}`}>{inc.status}</span></td>
                  <td><span className="mono" style={{fontWeight:600}}>{Number(inc.affected).toLocaleString()}</span></td>
                  <td style={{fontSize:'0.75rem',color:'var(--dim)'}}>{inc.created}</td>
                  <td>
                    <div style={{display:'flex',gap:6}}>
                      <button className="btn btn-sm btn-outline btn-icon" onClick={()=>setViewDetail(inc)}>👁️</button>
                      <button className="btn btn-sm btn-ghost btn-icon" onClick={()=>setIncidents(arr=>arr.map(i=>i.id===inc.id?{...i,status:'Resolved'}:i))}>✓</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals remain the same... */}
      {showModal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setShowModal(false)}>
          <div className="modal fade-up">
            <div className="modal-header">
              <div className="modal-title">⚠️ Log New Incident</div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={addIncident}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group">
                    <label className="form-label">Incident Type <span>*</span></label>
                    <select className="form-select" value={form.type} onChange={set('type')}>
                      {TYPES.map(t=><option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">District <span>*</span></label>
                    <select className="form-select" value={form.district} onChange={set('district')}>
                      {DISTRICTS.map(d=><option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location / Area <span>*</span></label>
                    <input className="form-input" placeholder="e.g. Adyar Basin, Ward 19" value={form.location} onChange={set('location')} required/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reported By <span>*</span></label>
                    <input className="form-input" placeholder="e.g. Field Officer Name" value={form.reported_by} onChange={set('reported_by')} required/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Severity Level <span>*</span></label>
                    <select className="form-select" value={form.severity} onChange={set('severity')}>
                      {SEVERITIES.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Initial Status</label>
                    <select className="form-select" value={form.status} onChange={set('status')}>
                      {STATUSES.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Estimated Casualties</label>
                    <input className="form-input" type="number" min="0" value={form.casualties} onChange={set('casualties')}/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Estimated Affected <span>*</span></label>
                    <input className="form-input" type="number" min="0" value={form.affected} onChange={set('affected')} required/>
                  </div>
                </div>
                <div className="form-group mt-12">
                  <label className="form-label">Incident Description <span>*</span></label>
                  <textarea className="form-textarea" placeholder="Describe the incident in detail..." value={form.description} onChange={set('description')} required></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={()=>setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Log Incident</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewDetail && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setViewDetail(null)}>
          <div className="modal fade-up">
            <div className="modal-header">
              <div>
                <div className="modal-title">{viewDetail.type}</div>
                <div style={{fontSize:'0.75rem',color:'var(--dim)',marginTop:3}}>{viewDetail.id} · {viewDetail.created}</div>
              </div>
              <button className="modal-close" onClick={()=>setViewDetail(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{display:'flex',gap:8,marginBottom:16}}>
                <span className={`badge ${SB[viewDetail.severity]}`}>{viewDetail.severity}</span>
                <span className={`badge ${STB[viewDetail.status]}`}>{viewDetail.status}</span>
              </div>
              <div className="form-grid form-grid-2" style={{marginBottom:14}}>
                {[
                  ['Location', viewDetail.location], ['District', viewDetail.district],
                  ['Reported By', viewDetail.reported_by], ['Affected', viewDetail.affected.toLocaleString()],
                ].map(([k,v])=>(
                  <div key={k}>
                    <div style={{fontSize:'0.68rem',color:'var(--dim)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:4}}>{k}</div>
                    <div style={{fontSize:'0.88rem',color:'var(--text)',fontWeight:600}}>{v}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{fontSize:'0.68rem',color:'var(--dim)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:6}}>Description</div>
                <div style={{fontSize:'0.875rem',color:'var(--muted)',lineHeight:1.7,background:'var(--bg)',padding:'12px 14px',borderRadius:8,border:'1px solid var(--border2)'}}>{viewDetail.description}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={()=>setViewDetail(null)}>Close</button>
              <button className="btn btn-primary" onClick={()=>{setIncidents(arr=>arr.map(i=>i.id===viewDetail.id?{...i,status:'Resolved'}:i));setViewDetail(null);}}>Mark Resolved</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
