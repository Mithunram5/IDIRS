import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import RiskMap from './pages/RiskMap';
import IncidentManager from './pages/IncidentManager';
import ResourceManager from './pages/ResourceManager';
import SmartDispatch from './pages/SmartDispatch';
import PredictionEngine from './pages/PredictionEngine';
import Analytics from './pages/Analytics';
import DataIngestion from './pages/DataIngestion';
import CitizenPortal from './pages/CitizenPortal';
import EvacuationOptimizer from './pages/EvacuationOptimizer';
import DigitalTwin from './pages/DigitalTwin';
import 'leaflet/dist/leaflet.css';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <div className="main-area">
          <TopBar />
          <div className="page-area">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/risk-map" element={<RiskMap />} />
              <Route path="/incidents" element={<IncidentManager />} />
              <Route path="/resources" element={<ResourceManager />} />
              <Route path="/dispatch" element={<SmartDispatch />} />
              <Route path="/prediction" element={<PredictionEngine />} />
              <Route path="/simulator" element={<DigitalTwin />} />
              <Route path="/evacuation" element={<EvacuationOptimizer />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/data" element={<DataIngestion />} />
              <Route path="/citizen" element={<CitizenPortal />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
