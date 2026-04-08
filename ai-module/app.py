import os
import pickle
from flask import Flask, request, jsonify

app = Flask(__name__)

# Singleton pattern: Load the model once when the app starts
model = None

model_path = os.path.join(os.path.dirname(__file__), "model", "fake_news_model.pkl")
if os.path.exists(model_path):
    with open(model_path, "rb") as f:
        model = pickle.load(f)
else:
    print("Warning: fake_news_model.pkl not found. Please run train.py first.")

@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "AI Module is running"}), 200

@app.route("/predict", methods=["POST"])
def predict_news():
    global model
    if model is None:
        return jsonify({"detail": "Model is not loaded."}), 500

    data = request.get_json(silent=True)
    if not data or not isinstance(data, dict):
        return jsonify({"detail": "Invalid JSON payload."}), 400

    text = data.get("text")
    if not isinstance(text, str) or not text.strip():
        return jsonify({"detail": "Text cannot be empty."}), 400

    try:
        proba = model.predict_proba([text])[0]
        pred_class = model.predict([text])[0]
        label = "FAKE" if pred_class == 1 else "REAL"
        confidence = float(max(proba)) * 100.0

        return jsonify({
            "prediction": label,
            "confidence_score": round(confidence, 2)
        }), 200
    except Exception as e:
        return jsonify({"detail": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
