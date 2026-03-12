# AI Integrated Disaster Intelligence & Response System (IDIRS)
**Complete Setup & Execution Guide**

This document contains step-by-step instructions on how to run IDIRS on your local machine, along with specific instructions for training the ML Model in Google Colab as requested.

## Project Structure
```text
IDIRS/
├── backend/
│   ├── app.py           # Flask server
│   └── requirements.txt # Python dependencies
├── data/
│   └── flood_dataset.csv # Sample dataset
├── frontend/
│   ├── src/             # React JSX front-end components
│   ├── index.html
│   └── package.json
├── ml_models/
│   └── train_model.py   # Script to train ML Model
└── HOW_TO_RUN.md        # This guide
```

---

## Step 1: Train the Machine Learning Model (Google Colab)

Since your laptop might struggle or you prefer a cloud solution for the ML training, we'll use **Google Colab**. This step will generate the `flood_model.pkl` file you need for the backend.

1. Go to [Google Colab](https://colab.research.google.com/) and create a **New Notebook**.
2. Download the `flood_dataset.csv` from the `IDIRS/data/` folder on your laptop.
3. In Colab, look at the left-hand sidebar, click on the **Folder icon** 📁 (Files), and **upload** `flood_dataset.csv`.
4. Create a new code block in Colab and paste the following code:

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

print("Loading dataset...")
data = pd.read_csv("flood_dataset.csv")

# Input features and Output target
X = data[['rainfall', 'river_level', 'humidity', 'temperature', 'elevation']]
y = data['flood_risk']

# Split Data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train the Random Forest Model
print("Training the ML Model...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Check accuracy
accuracy = model.score(X_test, y_test)
print(f"Model Training Completed! Accuracy: {accuracy * 100:.2f}%")

# Save as Pickle (.pkl)
pickle.dump(model, open("flood_model.pkl", "wb"))
print("Model saved to flood_model.pkl! You can now download it.")
```

5. Click the **Play button** ▶️ to run the code.
6. Once it finishes, refresh the file list on the left 📁. You will see a new file called `flood_model.pkl`.
7. **Download** `flood_model.pkl` (right-click -> Download) and place it inside your laptop's folder at:
`C:\Users\Suriyaprakash\OneDrive\Desktop\irids\ml_models\`

*(Note: The backend has a fallback mock-prediction mechanism if the file is missing, so you can test the UI immediately!)*

---

## Step 2: Start the Backend (Flask API)

The backend handles ML predictions.

1. Open a terminal or Command Prompt.
2. Navigate to the `backend` folder:
   ```bash
   cd C:\Users\Suriyaprakash\OneDrive\Desktop\irids\backend
   ```
3. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
   *(Installs flask, flask-cors, pandas, scikit-learn, numpy)*
4. Run the Flask server:
   ```bash
   python app.py
   ```
5. You should see `Running on http://127.0.0.1:5000`. Leave this terminal open.

---

## Step 3: Start the Frontend (React JSX + Modern UI)

The frontend uses React, JSX, and a sleek, modern glassmorphic design.

1. Open a **new, separate terminal**.
2. Navigate to the `frontend` folder:
   ```bash
   cd C:\Users\Suriyaprakash\OneDrive\Desktop\irids\frontend
   ```
3. Install Node dependencies (if you haven't already):
   ```bash
   npm install
   ```
4. Start the React development server:
   ```bash
   npm run dev
   ```
5. It will give you a local URL (e.g., `http://localhost:5173/`).
6. **Ctrl+Click** the URL to open your modern disaster intelligence dashboard in your web browser.

---

## Demonstration Flow for Judges

1. **Dashboard Open**: Show the modern dark-themed dashboard. Contrast the beautiful UI against a map interface.
2. **Inputs Panel**: Enter current environmental parameters (Rainfall, River level, etc.).
3. **Analyze**: Click "Run Prediction Model". The UI will query your Flask backend, which pushes the data through the Random Forest Colab Model you generated.
4. **Display**: Watch it spit out the live risk calculation dynamically.
5. **Real-time Map**: Show that the interactive map (using Leaflet) loads the highest risk targets and visualizes them on geographic overlays. Automatically color-coded constraints (Red=Danger).
