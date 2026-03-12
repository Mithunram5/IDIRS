import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

print("--- AI Integrated Disaster Intelligence & Response System ---")
print("Model Training Script for IDIRS")

# Paths configuration
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
data_path = os.path.join(BASE_DIR, "../data/flood_dataset.csv")
model_path = os.path.join(BASE_DIR, "flood_model.pkl")

# If you are running this in Google Colab, upload the dataset manually
# and change data_path to "flood_dataset.csv" and model_path to "flood_model.pkl"

try:
    print(f"Loading data from: {data_path}")
    data = pd.read_csv(data_path)

    # Features and target variable
    X = data[['rainfall', 'river_level', 'humidity', 'temperature', 'elevation']]
    y = data['flood_risk']

    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Train Random Forest
    print("Training Random Forest Classifier model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # Evaluate the model
    accuracy = model.score(X_test, y_test)
    print(f"Model training completed! Accuracy: {accuracy * 100:.2f}%")

    # Save the model to a pickle file
    print(f"Saving the model to: {model_path}")
    with open(model_path, "wb") as f:
        pickle.dump(model, f)
        
    print("✅ Model successfully exported as flood_model.pkl")
    print("Place this file in the 'ml_models' directory of your IDIRS project.")

except FileNotFoundError:
    print("❌ ERROR: Data file not found! Please check the path to your flood_dataset.csv.")
except Exception as e:
    print(f"❌ ERROR: Processing failed with exception: {str(e)}")
