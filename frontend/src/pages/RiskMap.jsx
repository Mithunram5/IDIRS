import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Marker } from 'react-leaflet';
import L from 'leaflet';

const ZONES = [
  { id:1, name:'Adyar Basin', district:'Chennai', lat:13.00, lng:80.25, risk:'Critical', pop:45000, rain:185, type:'Flood' },
  { id:2, name:'Marina Coast', district:'Chennai', lat:13.05, lng:80.28, risk:'High', pop:22000, rain:145, type:'Cyclone' },
  { id:3, name:'Tambaram', district:'Chennai', lat:12.92, lng:80.11, risk:'Medium', pop:68000, rain:92, type:'Urban Flood' },
  { id:4, name:'Nilgiris', district:'Ooty', lat:11.41, lng:76.69, risk:'High', pop:13000, rain:210, type:'Landslide' },
  { id:5, name:'Chembarambakkam', district:'Tiruvallur', lat:13.02, lng:80.00, risk:'High', pop:8000, rain:165, type:'Dam Risk' },
  { id:6, name:'Koyambedu', district:'Chennai', lat:13.07, lng:80.19, risk:'Low', pop:90000, rain:45, type:'Flood' },
  { id:7, name:'Madurai Central', district:'Madurai', lat:9.93, lng:78.12, risk:'Medium', pop:55000, rain:78, type:'Heat' },
];

const SHELTERS = [
  { id:101, name:'Shelter Alpha', lat:13.01, lng:80.24, capacity:500 },
  { id:102, name:'Shelter Beta', lat:13.04, lng:80.27, capacity:300 },
];

const HOSPITALS = [
  { id:201, name:'City GH', lat:13.03, lng:80.26 },
  { id:202, name:'Memorial Apex', lat:12.91, lng:80.12 },
];

const RC = { Critical:'#ef4444', High:'#f59e0b', Medium:'#3b82f6', Low:'#10b981' };
const RR = { Critical:32, High:22, Medium:16, Low:10 };

// Custom Icons for Layers
const shelterIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/1761/1761400.png',
  iconSize: [24, 24],
});
const hospitalIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  iconSize: [24, 24],
});

export default function RiskMap() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [layers, setLayers] = useState({ shelters: true, hospitals: false });

  const filtered = filter === 'All' ? ZONES : ZONES.filter(z => z.risk === filter);

  return (
    <div className="fade-up h-full flex flex-col">
      <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:20}}>
        <div className="page-header" style={{marginBottom:0}}>
          <div className="page-title">Risk Zone Map</div>
          <div className="page-sub">Geospatial threat visualization · Layered infrastructure monitoring</div>
        </div>
        <div style={{display:'flex',gap:12}}>
          <div className="topbar-chip" style={{padding:'4px 10px'}}>
             <label style={{display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}>
               <input type="checkbox" checked={layers.shelters} onChange={e=>setLayers(l=>({...l,shelters:e.target.checked}))}/>
               <span style={{fontSize:'0.75rem'}}>🏠 Shelters</span>
             </label>
          </div>
          <div className="topbar-chip" style={{padding:'4px 10px'}}>
             <label style={{display:'flex',alignItems:'center',gap:6,cursor:'pointer'}}>
               <input type="checkbox" checked={layers.hospitals} onChange={e=>setLayers(l=>({...l,hospitals:e.target.checked}))}/>
               <span style={{fontSize:'0.75rem'}}>🏥 Hospitals</span>
             </label>
          </div>
          <div className="topbar-sep"></div>
          {['All','Critical','High','Medium','Low'].map(f=>(
            <button key={f} onClick={()=>setFilter(f)}
              className={`btn btn-sm ${filter===f?'btn-primary':'btn-outline'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="grid-12 flex-1 overflow-hidden" style={{minHeight:0}}>
        <div className="col-8 h-full">
          <div className="card h-full">
            <div className="card-body p-0 relative h-full">
              <MapContainer center={[11.5,78.5]} zoom={7} style={{height:'100%',width:'100%'}} zoomControl={true}>
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"/>
                
                {filtered.map(z=>(
                  <CircleMarker key={z.id} center={[z.lat,z.lng]}
                    pathOptions={{color:RC[z.risk],fillColor:RC[z.risk],fillOpacity:0.3,weight:2}}
                    radius={RR[z.risk]}
                    eventHandlers={{click:()=>setSelected(z)}}>
                    <Popup>
                      <div style={{minWidth:170}}>
                        <div style={{fontSize:'0.65rem',fontWeight:700,color:RC[z.risk],textTransform:'uppercase',letterSpacing:'0.1em',marginBottom:4}}>{z.risk} Risk</div>
                        <div style={{fontWeight:700,fontSize:'0.9rem',marginBottom:8}}>{z.name}</div>
                        <div style={{fontSize:'0.8rem',color:'#94a3b8',lineHeight:1.8}}>
                          <div>📍 {z.district}</div>
                          <div>👥 {z.pop.toLocaleString()} at risk</div>
                          <div>🌧️ {z.rain}mm/hr</div>
                          <div>⚡ {z.type}</div>
                        </div>
                        {z.risk === 'Critical' && (
                          <div style={{marginTop:10}}>
                             <a href="/citizen" className="btn btn-sm btn-primary w-full" style={{textDecoration:'none',color:'white',justifyContent:'center'}}>View SOS Alerts</a>
                          </div>
                        )}
                      </div>
                    </Popup>
                </CircleMarker>
                ))}

                {layers.shelters && SHELTERS.map(s => (
                  <Marker key={s.id} position={[s.lat, s.lng]} icon={shelterIcon}>
                    <Popup>
                      <div style={{fontSize:'0.85rem'}}>
                        <strong>{s.name}</strong><br/>
                        Capacity: {s.capacity}
                      </div>
                    </Popup>
                  </Marker>
                ))}

                {layers.hospitals && HOSPITALS.map(h => (
                  <Marker key={h.id} position={[h.lat, h.lng]} icon={hospitalIcon}>
                    <Popup>
                      <div style={{fontSize:'0.85rem'}}>
                        <strong>{h.name}</strong><br/>
                        Emergency Unit Active
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
              <div className="map-overlay-shadow"></div>
            </div>
            {/* Legend */}
            <div style={{padding:'12px 16px',display:'flex',gap:20,borderTop:'1px solid var(--border2)',background:'var(--surface)'}}>
              {Object.entries(RC).map(([risk,color])=>(
                <div key={risk} style={{display:'flex',alignItems:'center',gap:6,fontSize:'0.75rem',color:'var(--muted)'}}>
                  <div style={{width:10,height:10,borderRadius:'50%',background:color}}></div>
                  {risk}
                </div>
              ))}
              <div className="topbar-sep"></div>
              <div style={{display:'flex',alignItems:'center',gap:6,fontSize:'0.72rem',color:'var(--dim)'}}>
                📡 Real-time Sat Data v4.1
              </div>
            </div>
          </div>
        </div>

        {/* Zone list */}
        <div className="col-4 card h-full">
          <div className="card-header">
            <div className="card-title">📋 Zone Registry</div>
            <span className="tag">{filtered.length} Zones</span>
          </div>
          <div className="card-body overflow-auto" style={{gap:8,display:'flex',flexDirection:'column'}}>
            {filtered.map(z=>(
              <div key={z.id}
                onClick={()=>setSelected(z)}
                style={{
                  background: selected?.id===z.id ? 'rgba(59,130,246,0.08)' : 'var(--bg)',
                  border: `1px solid ${selected?.id===z.id ? 'rgba(59,130,246,0.3)' : 'var(--border2)'}`,
                  borderRadius:10, padding:'12px 14px', cursor:'pointer', transition:'all 0.15s'
                }}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
                  <span style={{fontWeight:700,fontSize:'0.88rem',color:'var(--text)'}}>{z.name}</span>
                  <span className={`badge badge-${z.risk==='Critical'?'red':z.risk==='High'?'amber':z.risk==='Medium'?'blue':'green'}`}>{z.risk}</span>
                </div>
                <div style={{fontSize:'0.75rem',color:'var(--dim)'}}>📍 {z.district} · ⚡ {z.type}</div>
                <div style={{display:'flex',gap:12,marginTop:6,fontSize:'0.73rem',color:'var(--muted)'}}>
                  <span>👥 {z.pop.toLocaleString()}</span>
                  <span>🌧️ {z.rain}mm/hr</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
