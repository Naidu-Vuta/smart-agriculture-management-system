from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import io
import torch
import requests

from transformers import (
    AutoImageProcessor,
    AutoModelForImageClassification
)

# =====================================
# FLASK APPLICATION
# =====================================

app = Flask(__name__)
CORS(app)

# =====================================
# AI PLANT DISEASE DETECTION MODEL
# =====================================

MODEL_NAME = "neghani/plantvillage-mobilenetv2"

print("Loading AI model... Please wait.")

processor = AutoImageProcessor.from_pretrained(MODEL_NAME)
model = AutoModelForImageClassification.from_pretrained(MODEL_NAME)

model.eval()

print("AI model loaded successfully.")
print("Number of classes:", model.config.num_labels)


# =====================================
# DISEASE PREDICTION FUNCTION
# =====================================

def predict_disease(image):

    inputs = processor(images=image, return_tensors="pt")

    with torch.no_grad():
        outputs = model(**inputs)

    probabilities = torch.nn.functional.softmax(
        outputs.logits,
        dim=-1
    )

    confidence, predicted_class = torch.max(
        probabilities,
        dim=-1
    )

    predicted_label = model.config.id2label[
        predicted_class.item()
    ]

    confidence_value = confidence.item() * 100

    return {
        "prediction": predicted_label,
        "confidence": round(confidence_value, 2)
    }


# =====================================
# HOME ROUTE
# =====================================

@app.route("/")
def home():

    return jsonify({
        "message": "Smart Agriculture Management System API is running.",
        "modules": [
            "Plant Disease Detection",
            "Market Prices"
        ]
    })


# =====================================
# PLANT DISEASE DETECTION API
# =====================================

@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:

        return jsonify({
            "success": False,
            "error": "No image file received."
        }), 400

    image_file = request.files["image"]

    try:

        image = Image.open(
            io.BytesIO(image_file.read())
        )

        image = image.convert("RGB")

        result = predict_disease(image)

        return jsonify({
            "success": True,
            "prediction": result["prediction"],
            "confidence": result["confidence"]
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "error": "Could not process the image.",
            "details": str(error)
        }), 500


# =====================================
# LIVE AGRICULTURAL MARKET PRICES API
# =====================================

@app.route("/api/market-prices", methods=["GET"])
def get_market_prices():

    commodity = request.args.get(
        "commodity", ""
    ).strip()

    market = request.args.get(
        "market", ""
    ).strip()

    district = request.args.get(
        "district", ""
    ).strip()

    url = "https://api.dharun.dev/v1/mandi"

    params = {
        "state": "Andhra Pradesh",
        "limit": 100
    }

    if commodity:
        params["commodity"] = commodity

    if market and market != "all":
        params["market"] = market

    if district:
        params["district"] = district

    try:

        response = requests.get(
            url,
            params=params,
            timeout=20
        )

        response.raise_for_status()

        result = response.json()

        if not isinstance(result, dict):
            raise ValueError("Unexpected API response format")

        return jsonify({
            "success": True,
            "source": "AGMARKNET via third-party API",
            "data": result.get("data", [])
        })

    except (requests.RequestException, ValueError) as error:

        return jsonify({
            "success": False,
            "message": "Unable to fetch market prices.",
            "details": str(error)
        }), 503


# =====================================
# RUN FLASK APPLICATION
# =====================================

if __name__ == "__main__":

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )