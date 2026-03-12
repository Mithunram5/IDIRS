<div align="center">
  <!-- <img src="https://img.icons8.com/color/144/null/protect.png" alt="IDIRS Logo" width="100"/> -->
  <h1>🛡️ AI Integrated Disaster Intelligence & Response System (IDIRS)</h1>
  <p><em>Predict disasters early and coordinate rescue automatically</em></p>

  <p>
    <strong><a href="https://idirs.vercel.app">Live Demo</a></strong> · 
    <strong><a href="https://drive.google.com/file/d/1iVmy7bW-N2n6Ogai7A68cqEs-ersScQG/view?usp=sharing">Project Video</a></strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-blue" alt="React">
    <img src="https://img.shields.io/badge/Vite-5-purple" alt="Vite">
    <img src="https://img.shields.io/badge/Flask-3-black" alt="Flask">
    <img src="https://img.shields.io/badge/Machine_Learning-Scikit_Learn-orange" alt="Machine Learning">
  </p>
</div>
Note: This project is proprietary and is not open source. Unauthorized copying, modification, or distribution of this software is strictly prohibited.

---

## 🚀 Overview

The **AI Integrated Disaster Intelligence & Response System (IDIRS)** is a comprehensive platform designed to enhance disaster preparedness, response coordination, and recovery management using artificial intelligence, geospatial data, and real-time monitoring.

This system combines two critical components:
1. **AI Disaster Early Warning System**
2. **AI Disaster Response Coordination Platform**

By integrating prediction and response capabilities, the platform enables authorities to **anticipate disasters before they occur and efficiently manage emergency operations during and after the event**.

---

<div id="live-demo"></div>

## 🌐 Live Demo & Video

- **Live Application:** [[Live Link Here]](https://idirs.vercel.app/)
- **Project Explanation Video:** [[Link Here]](https://drive.google.com/file/d/1iVmy7bW-N2n6Ogai7A68cqEs-ersScQG/view?usp=sharing)

---

## 🎯 Key Features

### 🧠 Intelligence & Prediction
- **Prediction Engine:** AI models (Random Forest) predicting disaster probabilities (flood, cyclone, landslide) based on real-time weather, sensor, and historical data.
- **Analytics & Reports:** Historical trends, incident statistics, evacuation progress, and automated PDF report generation.
- **Digital Twin Simulator:** Stress test infrastructure with extreme weather scenarios (100-year floods, Cat 5 Cyclones).

### 📡 System & Data
- **Data Ingestion:** Real-time ingestion of meteorological APIs, geospatial satellite feeds, and hydrological sensors. Support for manual CSV/GIS uploads.
- **Risk Map:** Geospatial threat visualization using MapContainer and Leaflet. Live monitoring of critical infrastructure (hospitals, shelters).
- **Dashboard:** Operational overview, incident trends, weather widgets, and response time tracking.

### ⚙️ Operations & Response
- **Incident Manager:** Log, track, and manage disaster incidents by severity and type.
- **Asset Inventory:** Track and distribute essential resources (rescue boats, ambulances, shelters, NDRF teams).
- **Smart Dispatch:** AI-guided resource assignment prioritizing highest-risk incidents and tracking real-time deployments.
- **Evacuation Routes:** Dijkstra graph algorithm for optimal route calculation, avoiding flooded or blocked road networks.

### 📱 Citizen Portal
- **SOS Alerts:** Real-time distressed civilian tracking and response assignment.
- **AI Chatbot:** Automated assistance for the public to find shelters, evacuation routes, and emergency contacts.
- **Emergency Broadcast:** System to broadcast high-priority safety messages to districts.

---

## 💻 Tech Stack

- **Frontend:** React, Vite, React Router, Recharts, React Leaflet
- **Backend:** Python, Flask, Flask-CORS
- **Machine Learning:** Scikit-learn, Pandas, NumPy, Joblib
- **UI/UX:** Custom Glassmorphism Design System, CSS Variables

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python 3.9+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python app.py
```

---

## 🔒 License & Legal

Copyright © 2026 Mithunram. All rights reserved.
This software and its documentation are the confidential and proprietary information of Mithunram.
