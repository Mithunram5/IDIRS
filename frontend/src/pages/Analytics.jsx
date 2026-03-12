import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const incidentsByType = [
  { name:'Flood', count:34 }, { name:'Cyclone', count:12 }, { name:'Landslide', count:8 },
  { name:'Heat', count:5 }, { name:'Dam', count:7 }, { name:'Urban Flood', count:21 },
];
const severityDist = [
  { name:'Critical', value:4 }, { name:'High', value:14 }, { name:'Medium', value:22 }, { name:'Low', value:31 },
];
const SEVERITY_COLORS = ['#ef4444','#f59e0b','#3b82f6','#10b981'];
const monthly = [
  {m:'Oct',incidents:28,resolved:22},{m:'Nov',incidents:19,resolved:18},{m:'Dec',incidents:35,resolved:30},
  {m:'Jan',incidents:14,resolved:14},{m:'Feb',incidents:22,resolved:19},{m:'Mar',incidents:41,resolved:12},
];
const evacuationStats = [
  {week:'W1',evacuated:3200,sheltered:1800},{week:'W2',evacuated:5400,sheltered:3100},
  {week:'W3',evacuated:8900,sheltered:5200},{week:'W4',evacuated:14392,sheltered:9400},
];

const TOOLTIP_STYLE = {background:'#1e293b',border:'1px solid rgba(51,65,85,0.6)',borderRadius:8,color:'#f8fafc',fontSize:12};

export default function Analytics() {
  return (
    <div className="fade-up">
      <div className="page-header flex justify-between items-center">
        <div>
          <div className="page-title">Analytics & Reports</div>
          <div className="page-sub">Historical trends · incident statistics · March 2026</div>
        </div>
        <button className="btn btn-outline" onClick={() => alert('Generating full research report PDF...')}>📥 Full Report (PDF)</button>
      </div>

      {/* Top KPIs */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:14,marginBottom:22}}>
        {[
          {label:'Total Incidents', val:'71', sub:'All time', color:'var(--text)'},
          {label:'Avg Response', val:'24m', sub:'-3m from last month', color:'var(--green)'},
          {label:'Lives Saved', val:'1,847', sub:'Direct interventions', color:'var(--blue)'},
          {label:'Resources Used', val:'312', sub:'Deployments this month', color:'var(--amber)'},
          {label:'Prediction Accuracy', val:'94.2%', sub:'ML model performance', color:'var(--purple)'},
        ].map(k=>(
          <div key={k.label} className="kpi" style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,padding:'14px 16px'}}>
            <div style={{fontSize:'0.6rem',color:'var(--dim)',fontWeight:800,textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:8}}>{k.label}</div>
            <div style={{fontSize:'1.8rem',fontWeight:900,color:k.color,lineHeight:1}}>{k.val}</div>
            <div style={{fontSize:'0.7rem',color:'var(--dim)',marginTop:6}}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-12">

        {/* Monthly trend */}
        <div className="col-8 card">
          <div className="card-header">
            <div className="card-title">📈 Monthly Incident Trend</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthly} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false}/>
                <XAxis dataKey="m" tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={TOOLTIP_STYLE}/>
                <Legend wrapperStyle={{fontSize:12,color:'#94a3b8'}}/>
                <Bar dataKey="incidents" fill="#3b82f6" radius={[4,4,0,0]} name="Reported"/>
                <Bar dataKey="resolved" fill="#10b981" radius={[4,4,0,0]} name="Resolved"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Severity Pie */}
        <div className="col-4 card">
          <div className="card-header">
            <div className="card-title">🍩 Severity Distribution</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={severityDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                  {severityDist.map((_, i) => <Cell key={i} fill={SEVERITY_COLORS[i]}/>)}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE}/>
              </PieChart>
            </ResponsiveContainer>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginTop:20}}>
              {severityDist.map((d,i)=>(
                <div key={d.name} style={{display:'flex',alignItems:'center',gap:6,fontSize:'0.68rem',color:'var(--muted)',fontWeight:700}}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:SEVERITY_COLORS[i],flexShrink:0}}></div>
                  {d.name.toUpperCase()} ({d.value})
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Incident by type */}
        <div className="col-6 card">
          <div className="card-header">
            <div className="card-title">⚡ Incidents by Type</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={incidentsByType} layout="vertical" barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" horizontal={false}/>
                <XAxis type="number" tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis dataKey="name" type="category" tick={{fill:'#94a3b8',fontSize:11}} axisLine={false} tickLine={false} width={80}/>
                <Tooltip contentStyle={TOOLTIP_STYLE}/>
                <Bar dataKey="count" fill="#8b5cf6" radius={[0,4,4,0]} name="Count"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Evacuation area chart */}
        <div className="col-6 card">
          <div className="card-header">
            <div className="card-title">🏠 Evacuation Progress</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={evacuationStats}>
                <defs>
                  <linearGradient id="evGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.4)" vertical={false}/>
                <XAxis dataKey="week" tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:12}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={TOOLTIP_STYLE}/>
                <Area type="monotone" dataKey="evacuated" stroke="#3b82f6" fill="url(#evGrad1)" strokeWidth={2} name="Evacuated"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
