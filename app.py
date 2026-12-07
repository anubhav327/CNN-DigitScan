import io
import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from PIL import Image, ImageOps
from tensorflow import keras

app = FastAPI(title="DigitScan — CNN Handwritten Digit Recognizer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = keras.models.load_model("cnn_model.h5")

@app.get("/")
def serve_frontend():
    return FileResponse("index.html")

@app.get("/app.js")
def serve_js():
    return FileResponse("app.js")

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        img = Image.open(io.BytesIO(contents)).convert("L")
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image file.")

    img = ImageOps.invert(img).resize((28, 28))
    x = (np.array(img) / 255.0).reshape(1, 28, 28, 1)
    p = model.predict(x, verbose=0)[0]

    return {
        "digit": int(np.argmax(p)),
        "confidence": round(float(np.max(p)) * 100, 2),
    }