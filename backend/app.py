from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os

app = Flask(__name__)
# Enable CORS so the React frontend can communicate with the backend
CORS(app)

# Provide a fallback mock prediction in case the model file doesn't exist yet
# This lets the frontend dev continue even if the ML model isn't built yet
MODEL_PATH = os.path.join(os.path.dirname(__file__), "../ml_models/flood_model.pkl")
try:
    model = pickle.load(open(MODEL_PATH, "rb"))
    print("✅ ML Model loaded successfully.")
except FileNotFoundError:
    model = None
    print("⚠️ Warning: flood_model.pkl not found. API will use mock predictions until it is added.")

@app.route("/predict_flood", methods=["POST"])
def predict():
    data = request.json
    
    # Simple validation
    required_keys = ["rainfall", "river_level", "humidity", "temperature", "elevation"]
    if not all(k in data for k in required_keys):
        return jsonify({"error": "Missing required data points"}), 400

    if model:
        features = np.array([[ 
            float(data["rainfall"]),
            float(data["river_level"]),
            float(data["humidity"]),
            float(data["temperature"]),
            float(data["elevation"])
        ]])
        prediction = model.predict(features)[0]
    else:
        # Mock prediction logic for rapid prototyping
        rainfall = float(data["rainfall"])
        if rainfall > 110:
            prediction = "High"
        elif rainfall > 70:
            prediction = "Medium"
        else:
            prediction = "Low"

    return jsonify({"flood_risk": prediction})

@app.route("/risk_zones", methods=["GET"])
def risk_zones():
    # Return predefined locations with predicted risk values for the map
    # In a full production system, this would be queried from a database
    zones = [
        {"id": 1, "name": "Chennai", "lat": 13.0827, "lng": 80.2707, "risk": "High"},
        {"id": 2, "name": "Mumbai", "lat": 19.0760, "lng": 72.8777, "risk": "Medium"},
        {"id": 3, "name": "Delhi", "lat": 28.7041, "lng": 77.1025, "risk": "Low"},
        {"id": 4, "name": "Kolkata", "lat": 22.5726, "lng": 88.3639, "risk": "Medium"},
        {"id": 5, "name": "Bengaluru", "lat": 12.9716, "lng": 77.5946, "risk": "Low"}
    ]
    return jsonify(zones)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
