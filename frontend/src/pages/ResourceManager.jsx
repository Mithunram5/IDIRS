import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const INIT_RESOURCES = [
  { id:'RES-001', name:'Rescue Boat Alpha', type:'Watercraft', district:'Chennai', status:'Deployed', location:'Adyar Flood Zone', quantity:1, contact:'9876543210', last_updated:'2026-03-12 20:00' },
  { id:'RES-002', name:'Ambulance Unit 04', type:'Ambulance', district:'Chennai', status:'Available', location:'GH Chennai Base', quantity:1, contact:'108', last_updated:'2026-03-12 19:45' },
  { id:'RES-003', name:'Relief Drone DR-9', type:'Drone', district:'Ooty', status:'Deployed', location:'Nilgiris Zone', quantity:1, contact:'N/A', last_updated:'2026-03-12 18:30' },
  { id:'RES-004', name:'Emergency Shelter Camp', type:'Shelter', district:'Chennai', status:'Active', location:'Jawaharlal Nehru Stadium', quantity:800, contact:'044-25300100', last_updated:'2026-03-12 17:00' },
  { id:'RES-005', name:'Water Tanker Fleet', type:'Water Supply', district:'Tiruvallur', status:'Available', location:'Chembarambakkam Depot', quantity:6, contact:'9988776655', last_updated:'2026-03-12 16:20' },
  { id:'RES-006', name:'NDRF Team Bravo', type:'Rescue Team', district:'Chennai', status:'Standby', location:'NDRF Camp, Chennai', quantity:30, contact:'011-23438091', last_updated:'2026-03-12 15:00' },
  { id:'RES-007', name:'Medical Camp Delta', type:'Medical', district:'Ooty', status:'Active', location:'Govt Hospital, Ooty', quantity:50, contact:'0423-2442217', last_updated:'2026-03-12 14:00' },
];

const TYPES = ['Ambulance','Rescue Team','Shelter','Water Supply','Drone','Watercraft','Medical','Food Supply','Electricity','Communication'];
const TYPE_COLORS = { 
  Ambulance: '#ef4444', 
  'Rescue Team': '#3b82f6', 
  Shelter: '#10b981', 
  'Water Supply': '#06b6d4', 
  Drone: '#8b5cf6', 
  Watercraft: '#f59e0b', 
  Medical: '#ec4899',
  Other: '#64748b'
};

const STATUSES = ['Available','Deployed','Standby','Active','Maintenance','Unavailable'];
const DISTRICTS = ['Chennai','Tiruvallur','Kanchipuram','Ooty','Coimbatore','Madurai','Salem','Trichy'];

const STATUS_BADGE = { Available:'badge-green', Deployed:'badge-red', Standby:'badge-amber', Active:'badge-blue', Maintenance:'badge-gray', Unavailable:'badge-gray' };

const BLANK = { name:'', type:'Ambulance', district:'Chennai', status:'Available', location:'', quantity:1, contact:'' };

export default function ResourceManager() {
  const [resources, setResources] = useState(INIT_RESOURCES);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');

  const set = k => e => setForm(f => ({...f, [k]: e.target.value}));

  const openAdd = () => { setEditItem(null); setForm(BLANK); setShowModal(true); };
  const openEdit = item => { setEditItem(item); setForm({...item}); setShowModal(true); };

  const saveResource = e => {
    e.preventDefault();
    const ts = new Date().toLocaleString('en-IN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
    if(editItem) {
      setResources(arr => arr.map(r => r.id===editItem.id ? {...form, id:editItem.id, last_updated:ts} : r));
    } else {
      setResources(arr => [{...form, id:`RES-00${arr.length+12}`, last_updated:ts}, ...arr]);
    }
    setShowModal(false);
  };

  const deleteResource = id => setResources(arr => arr.filter(r => r.id !== id));

  const filtered = resources.filter(r =>
    (filterType==='All' || r.type===filterType) &&
    (filterStatus==='All' || r.status===filterStatus) &&
    (search==='' || r.name.toLowerCase().includes(search.toLowerCase()) || r.district.toLowerCase().includes(search.toLowerCase()))
  );

  const distributionData = Object.entries(
    resources.reduce((acc, r) => {
      acc[r.type] = (acc[r.type] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="fade-up">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:20}}>
        <div>
          <div className="page-title">Resource Manager</div>
          <div className="page-sub">Manage rescue assets, shelters, and emergency supplies</div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>＋ Add Resource</button>
      </div>

      <div className="grid-12 mb-20">
        <div className="col-8">
           <div className="kpi-grid m-0" style={{height:'100%'}}>
              {[
                {label:'Total Resources', val:resources.length, color:'var(--blue)', icon:'📦'},
                {label:'Available', val:resources.filter(r=>r.status==='Available').length, color:'var(--green)', icon:'✅'},
                {label:'Deployed', val:resources.filter(r=>r.status==='Deployed').length, color:'var(--red)', icon:'🚨'},
                {label:'Active', val:resources.filter(r=>r.status==='Active').length, color:'var(--amber)', icon:'⚡'},
              ].map(s => (
                <div key={s.label} className="kpi" style={{padding:'14px 18px',display:'flex',alignItems:'center',gap:14,background:'var(--surface)'}}>
                  <div style={{fontSize:'1.5rem'}}>{s.icon}</div>
                  <div>
                    <div style={{fontSize:'1.5rem',fontWeight:900,color:s.color,lineHeight:1}}>{s.val}</div>
                    <div style={{fontSize:'0.65rem',color:'var(--dim)',marginTop:3,fontWeight:700,textTransform:'uppercase'}}>{s.label}</div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="col-4 card" style={{padding:0}}>
           <div className="card-header" style={{padding:'10px 18px'}}>
             <div className="card-title" style={{fontSize:'0.65rem'}}>Asset Distribution</div>
           </div>
           <div className="card-body" style={{padding:'10px',display:'flex',alignItems:'center',gap:15}}>
              <div style={{width:100,height:100}}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={distributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={28} outerRadius={40}>
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={TYPE_COLORS[entry.name] || TYPE_COLORS.Other} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{flex:1,display:'grid',gridTemplateColumns:'1fr 1fr',gap:6}}>
                  {distributionData.slice(0, 4).map(d => (
                    <div key={d.name} style={{fontSize:'0.68rem',color:'var(--muted)',display:'flex',alignItems:'center',gap:5}}>
                      <div style={{width:6,height:6,borderRadius:'50%',background:TYPE_COLORS[d.name]||TYPE_COLORS.Other}}></div>
                      <span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{d.name}</span>
                    </div>
                  ))}
              </div>
           </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap',alignItems:'center'}}>
        <div className="topbar-chip" style={{padding:'2px 12px'}}>
          <input
            className="form-input" placeholder="🔍 Search resources..."
            value={search} onChange={e=>setSearch(e.target.value)}
            style={{width:200,background:'transparent',border:'none',padding:'4px 0',fontSize:'0.78rem',color:'var(--text)',outline:'none'}}
          />
        </div>
        <select className="form-select" value={filterType} onChange={e=>setFilterType(e.target.value)} style={{width:140,padding:'6px 12px',fontSize:'0.78rem'}}>
          <option value="All">All Types</option>
          {TYPES.map(t=><option key={t}>{t}</option>)}
        </select>
        <select className="form-select" value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{width:140,padding:'6px 12px',fontSize:'0.78rem'}}>
          <option value="All">All Status</option>
          {STATUSES.map(s=><option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-sm btn-outline" onClick={()=>{setSearch('');setFilterType('All');setFilterStatus('All');}}>Reset Filters</button>
        <span style={{marginLeft:'auto',fontSize:'0.72rem',color:'var(--dim)',fontWeight:700}}>{filtered.length} RECORDS FOUND</span>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-body p-0">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '8%' }}>ID</th>
                <th style={{ width: '22%' }}>Resource Name</th>
                <th style={{ width: '12%' }}>Type</th>
                <th style={{ width: '12%' }}>District</th>
                <th style={{ width: '12%' }}>Status</th>
                <th style={{ width: '20%' }}>Location</th>
                <th style={{ width: '8%' }}>Qty</th>
                <th style={{ width: '6%' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r=>(
                <tr key={r.id}>
                  <td><span className="mono text-blue" style={{fontWeight:600,fontSize:'0.78rem'}}>{r.id}</span></td>
                  <td><strong>{r.name}</strong><div style={{fontSize:'0.65rem',color:'var(--dim)',marginTop:2}}>Update: {r.last_updated}</div></td>
                  <td><span className="tag" style={{fontSize:'0.65rem'}}>{r.type}</span></td>
                  <td style={{fontSize:'0.8rem'}}>{r.district}</td>
                  <td><span className={`badge ${STATUS_BADGE[r.status]}`}>{r.status}</span></td>
                  <td style={{maxWidth:160}}><span style={{fontSize:'0.78rem',color:'var(--muted)'}}>{r.location}</span></td>
                  <td className="mono" style={{fontWeight:700,fontSize:'0.85rem'}}>{r.quantity}</td>
                  <td>
                    <div style={{display:'flex',gap:6}}>
                      <button className="btn btn-sm btn-outline btn-icon" title="Edit" onClick={()=>openEdit(r)}>✏️</button>
                      <button className="btn btn-sm btn-ghost text-red btn-icon" title="Delete" onClick={()=>deleteResource(r.id)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal form remains the same but wrapped in card structure if needed, or just keep as is */}
      {showModal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setShowModal(false)}>
          <div className="modal fade-up">
            <div className="modal-header">
              <div className="modal-title">{editItem?'✏️ Edit Resource':'＋ Add New Resource'}</div>
              <button className="modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={saveResource}>
              <div className="modal-body">
                <div className="form-grid form-grid-2">
                  <div className="form-group" style={{gridColumn:'span 2'}}>
                    <label className="form-label">Resource Name <span>*</span></label>
                    <input className="form-input" placeholder="e.g. Rescue Boat Alpha" value={form.name} onChange={set('name')} required/>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Type <span>*</span></label>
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
                    <label className="form-label">Deployment Status <span>*</span></label>
                    <select className="form-select" value={form.status} onChange={set('status')}>
                      {STATUSES.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quantity</label>
                    <input className="form-input" type="number" min="1" value={form.quantity} onChange={set('quantity')}/>
                  </div>
                  <div className="form-group" style={{gridColumn:'span 2'}}>
                    <label className="form-label">Current Location / Base <span>*</span></label>
                    <input className="form-input" placeholder="e.g. GH Chennai Base" value={form.location} onChange={set('location')} required/>
                  </div>
                  <div className="form-group" style={{gridColumn:'span 2'}}>
                    <label className="form-label">Contact Number</label>
                    <input className="form-input" placeholder="e.g. 9876543210" value={form.contact} onChange={set('contact')}/>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={()=>setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editItem?'Save Changes':'Add Resource'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
