import React, { useState } from 'react';

const SOS_ALERTS = [
  { id:'SOS-081', name:'Ramesh Kumar', location:'Adyar 4th Street', district:'Chennai', message:'House flooding. 3 elderly people need evacuation.', lat:'13.0024', lng:'80.2565', time:'5m ago', severity:'Critical', status:'Pending' },
  { id:'SOS-080', name:'Priya Nair', location:'Marina 2nd Avenue', district:'Chennai', message:'Roof collapsed. Family of 4 stranded.', lat:'13.0524', lng:'80.2824', time:'12m ago', severity:'High', status:'Dispatched' },
  { id:'SOS-079', name:'Mohammed Ali', location:'Tambaram West', district:'Chennai', message:'Car stuck in flood water. Need tow and rescue.', lat:'12.9226', lng:'80.1175', time:'28m ago', severity:'Medium', status:'Resolved' },
];

const SB = { Critical:'badge-red', High:'badge-amber', Medium:'badge-blue', Low:'badge-green' };
const STB = { Pending:'badge-red', Dispatched:'badge-amber', Resolved:'badge-green' };

export default function CitizenPortal() {
  const [alerts, setAlerts] = useState(SOS_ALERTS);
  const [activeTab, setActiveTab] = useState('sos');
  const [chatMsg, setChatMsg] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { from:'ai', text:'Hello! I am IDIRS AI Assistant. How can I help you? You can ask about shelter locations, evacuation routes, or emergency contacts.' },
  ]);
  const [sending, setSending] = useState(false);

  const AI_RESPONSES = {
    shelter: 'The nearest active shelter is Jawaharlal Nehru Stadium, Chennai (800 capacity, currently 62% filled). Address: Gate 3, Nandanam, Chennai – 600035. Contact: 044-25300100.',
    route: 'Safest evacuation route: Take Anna Salai → Guindy Bridge → NH-48. Avoid Adyar River Road (flooded). Estimated time to nearest shelter: 22 minutes.',
    emergency: 'Emergency Numbers: NDRF: 011-23438091 | Ambulance: 108 | Police: 100 | District Disaster Control: 044-25384510',
    flood: 'Current flood risk for Chennai: HIGH. Adyar Basin and Marina Coastal areas are under active flood watch. Please avoid low-lying areas and move to elevated ground.',
    default: 'I understand your concern. Please call 108 for immediate medical assistance or 100 for police. For disaster-specific help, contact the District Collector office at 044-25384510.',
  };

  const sendChat = async () => {
    if(!chatMsg.trim()) return;
    const userMsg = chatMsg.trim();
    setChatHistory(h=>[...h,{from:'user',text:userMsg}]);
    setChatMsg('');
    setSending(true);
    await new Promise(r=>setTimeout(r,1000));
    const lower = userMsg.toLowerCase();
    const reply = lower.includes('shelter') ? AI_RESPONSES.shelter :
                  lower.includes('route')||lower.includes('evacu') ? AI_RESPONSES.route :
                  lower.includes('emergency')||lower.includes('number')||lower.includes('contact') ? AI_RESPONSES.emergency :
                  lower.includes('flood')||lower.includes('risk') ? AI_RESPONSES.flood : AI_RESPONSES.default;
    setChatHistory(h=>[...h,{from:'ai',text:reply}]);
    setSending(false);
  };

  const dispatch = id => setAlerts(a=>a.map(x=>x.id===id?{...x,status:'Dispatched'}:x));
  const resolve = id => setAlerts(a=>a.map(x=>x.id===id?{...x,status:'Resolved'}:x));

  return (
    <div className="fade-up">
      <div className="page-header">
        <div className="page-title">Citizen Portal</div>
        <div className="page-sub">Public interaction management · SOS alerts · AI assistant</div>
      </div>

      {/* Tabs */}
      <div className="card mb-16" style={{background:'rgba(255,255,255,0.01)'}}>
         <div className="card-body py-12 px-20 flex items-center justify-between" style={{padding:'8px 20px'}}>
            <div style={{display:'flex',gap:6}}>
              {[
                {key:'sos',label:'🆘 SOS Alerts'},
                {key:'chat',label:'🤖 AI Chatbot'},
                {key:'broadcast',label:'📣 Broadcast'},
              ].map(t=>(
                <button key={t.key} onClick={()=>setActiveTab(t.key)}
                  className={`btn btn-sm ${activeTab===t.key?'btn-primary':'btn-ghost'}`} style={{fontSize:'0.75rem',padding:'6px 14px'}}>
                  {t.label}
                </button>
              ))}
            </div>
            {activeTab === 'sos' && (
               <div style={{display:'flex',gap:12}}>
                  <span className="badge badge-red">{alerts.filter(a=>a.status==='Pending').length} Pending</span>
                  <span className="badge badge-blue">{alerts.filter(a=>a.status!=='Pending').length} Handled</span>
               </div>
            )}
         </div>
      </div>

      {activeTab==='sos' && (
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {alerts.map(a=>(
            <div key={a.id} className="card">
              <div className="card-body">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
                  <div>
                    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
                      <span className="mono text-blue" style={{fontSize:'0.8rem',fontWeight:600}}>{a.id}</span>
                      <span className={`badge ${SB[a.severity]}`}>{a.severity}</span>
                      <span className={`badge ${STB[a.status]}`}>{a.status}</span>
                      <span style={{fontSize:'0.72rem',color:'var(--dim)'}}>{a.time}</span>
                    </div>
                    <div style={{fontWeight:700,fontSize:'0.95rem',color:'var(--text)'}}>{a.name}</div>
                    <div style={{fontSize:'0.8rem',color:'var(--dim)',marginTop:2}}>📍 {a.location}, {a.district}</div>
                  </div>
                  <div style={{display:'flex',gap:8}}>
                    {a.status==='Pending' && <button className="btn btn-sm btn-primary" onClick={()=>dispatch(a.id)}>Dispatch Team</button>}
                    {a.status==='Dispatched' && <button className="btn btn-sm btn-success" onClick={()=>resolve(a.id)}>Mark Resolved</button>}
                    {a.status==='Resolved' && <span style={{fontSize:'0.78rem',color:'var(--green)',fontWeight:600}}>✓ Resolved</span>}
                  </div>
                </div>
                <div style={{background:'var(--bg)',border:'1px solid var(--border2)',borderRadius:10,padding:'12px 14px',fontSize:'0.875rem',color:'var(--muted)',lineHeight:1.6}}>
                  "{a.message}"
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab==='chat' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20,height:'calc(100vh - 300px)',minHeight:450}}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">🤖 Assistant Interaction Log</div>
            </div>
            <div className="card-body flex flex-col p-0 overflow-hidden">
               <div style={{flex:1,overflowY:'auto',padding:'20px',display:'flex',flexDirection:'column',gap:12}}>
                  {chatHistory.map((msg,i)=>(
                    <div key={i} style={{display:'flex',justifyContent:msg.from==='user'?'flex-end':'flex-start'}}>
                      <div style={{
                        maxWidth:'80%', padding:'12px 16px', borderRadius:14,
                        background: msg.from==='user' ? 'var(--blue)' : 'var(--surface2)',
                        color: msg.from==='user' ? 'white' : 'var(--text)',
                        fontSize:'0.875rem', lineHeight:1.6,
                        border: msg.from==='user' ? 'none' : '1px solid var(--border2)',
                        borderRadius: msg.from==='user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                      }}>
                        <div style={{fontSize:'0.65rem',fontWeight:800,marginBottom:4,opacity:0.7,textTransform:'uppercase'}}>
                          {msg.from==='user' ? 'Citizen' : 'IDIRS AI'}
                        </div>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div style={{display:'flex',gap:4,padding:'10px 16px',background:'var(--surface2)',borderRadius:'14px 14px 14px 4px',width:'fit-content'}}>
                      <div className="dot-pulse" style={{width:6,height:6}}></div>
                    </div>
                  )}
               </div>
               <div style={{padding:'16px 20px',borderTop:'1px solid var(--border2)',background:'rgba(255,255,255,0.01)',display:'flex',gap:10}}>
                  <input className="form-input" style={{flex:1}} placeholder="Type AI training prompt or manual reply..."
                    value={chatMsg} onChange={e=>setChatMsg(e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&!sending&&sendChat()}/>
                  <button className="btn btn-primary" onClick={sendChat} disabled={sending||!chatMsg.trim()}>Send ↑</button>
               </div>
            </div>
          </div>

          <div className="card">
             <div className="card-header"><div className="card-title">💡 Analysis</div></div>
             <div className="card-body">
                <div style={{fontSize:'0.75rem',color:'var(--dim)',lineHeight:1.6}}>
                   This interface allows research officers to monitor AI-Citizen interactions and intervene if necessary.
                </div>
                <div className="divider"></div>
                {['Shelter Info','Route Guidance','Emergency Contacts','Current Risks'].map(q=>(
                  <button key={q} onClick={()=>{setChatMsg(`Tell me about ${q}`);}}
                    className="btn btn-ghost btn-sm w-full" style={{justifyContent:'flex-start',marginBottom:6,fontSize:'0.75rem'}}>
                    Refine: {q}
                  </button>
                ))}
             </div>
          </div>
        </div>
      )}

      {activeTab==='broadcast' && (
        <div style={{maxWidth:800}}>
          <div className="card">
            <div className="card-header"><div className="card-title">📣 Emergency Broadcast System</div></div>
            <div className="card-body">
              <div className="form-grid form-grid-2">
                <div className="form-group">
                  <label className="form-label">Alert Type</label>
                  <select className="form-select">
                    <option>Flood Warning</option><option>Cyclone Alert</option><option>Evacuation Order</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-select">
                     <option>Critical</option><option>High</option><option>Normal</option>
                  </select>
                </div>
                <div className="form-group" style={{gridColumn:'span 2'}}>
                  <label className="form-label">Message Content</label>
                  <textarea className="form-textarea" placeholder="Public safety message..."></textarea>
                </div>
              </div>
              <div style={{marginTop:20,display:'flex',justifyContent:'flex-end',gap:12}}>
                 <button className="btn btn-outline" onClick={() => alert('Broadcast simulation scheduled.')}>Schedule</button>
                 <button className="btn btn-danger" onClick={() => alert('ALERT SENT TO ALL DISTRICTS.')}>📣 SEND NOW</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
