import React from 'react';
import { NavLink } from 'react-router-dom';

const NAV = [
  {
    section: 'Overview',
    items: [
      { path: '/',          label: 'Dashboard',         icon: '🏠', end: true },
      { path: '/risk-map',  label: 'Risk Map',          icon: '🗺️' },
    ]
  },
  {
    section: 'Operations',
    items: [
      { path: '/incidents', label: 'Incident Manager',  icon: '⚠️', badge: 3 },
      { path: '/resources', label: 'Asset Inventory',   icon: '🚑' },
      { path: '/dispatch',  label: 'Smart Dispatch',    icon: '🚁' },
      { path: '/evacuation',label: 'Evacuation Routes', icon: '🛣️' },
    ]
  },
  {
    section: 'Intelligence',
    items: [
      { path: '/prediction',label: 'Prediction Engine', icon: '🧠' },
      { path: '/simulator', label: 'Digital Twin Sim',  icon: '🌐' },
      { path: '/analytics', label: 'Analytics',          icon: '📊' },
    ]
  },
  {
    section: 'System',
    items: [
      { path: '/data',      label: 'Data Ingestion',    icon: '📡' },
      { path: '/citizen',   label: 'Citizen Portal',    icon: '📱' },
    ]
  },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">🛡️</div>
          <div>
            <div className="sidebar-title">IDIRS</div>
          </div>
        </div>
        <div className="sidebar-subtitle" style={{ marginTop: 8 }}>
          Disaster Intelligence System
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0' }}>
        {NAV.map(group => (
          <div className="nav-section" key={group.section}>
            <div className="nav-section-label">{group.section}</div>
            {group.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <span style={{ width: 22, textAlign: 'center', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.icon}
                </span>
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="sys-status">
          <div className="dot-pulse"></div>
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#34d399' }}>SYSTEM ONLINE</div>
            <div style={{ fontSize: '0.63rem', color: 'var(--dim)', marginTop: 1 }}>All services active</div>
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: '0.68rem', color: 'var(--dim)', textAlign: 'center' }}>
          NDRF · NDMA · v2.5.0
        </div>
      </div>
    </aside>
  );
}
