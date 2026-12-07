# DigitScan — CNN Handwritten Digit Recognizer & Computer Vision API

A real-time Deep Learning web application and REST API built with **TensorFlow/Keras** and **FastAPI** that recognizes handwritten digits (`0–9`) from either an interactive browser drawing canvas or uploaded images, returning predicted digits with calibrated confidence scores.

**Live Application:** `https://<your-render-service>.onrender.com`  
**Interactive API Docs (Swagger):** `https://<your-render-service>about:sanitized`

---

## Tech Stack
* **Backend:** Python 3.12, FastAPI, Uvicorn, Python-Multipart
* **Deep Learning & Image Processing:** TensorFlow / Keras (`cnn_model.h5`), Pillow (`PIL`), NumPy
* **Frontend:** HTML5 Canvas (Touch & Mouse Drawing Pad), CSS3, Vanilla JavaScript (`fetch` API)
* **DevOps & Deployment:** Docker, Render Cloud

---

## Key Features
* **Interactive HTML5 Drawing Canvas:** Draw any digit (`0–9`) directly in the browser with mouse or touch support and run instant CNN inference without uploading external files.
* **Dual Input Support:** Supports both live canvas drawing predictions and standard image file uploads (`PNG`, `JPG`).
* **Automated MNIST Preprocessing Pipeline:** Converts incoming images to grayscale (`L`), inverts pixel polarity (`ImageOps.invert`) to match MNIST formatting, resizes to `28×28`, normalizes pixel intensities (`0.0–1.0`), and reshapes to `(1, 28, 28, 1)`.
* **Lightweight Cloud Container:** Uses `tensorflow-cpu` for fast Docker image builds and low-memory cloud execution on Render.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the DigitScan interactive drawing canvas & upload UI (`index.html`) |
| `GET` | `/app.js` | Serves the frontend canvas & API integration logic |
| `GET` | `/health` | Health-check endpoint verifying API availability |
| `POST` | `/predict` | Accepts an image file (`multipart/form-data`), runs CNN inference, and returns the predicted digit (`0–9`) and confidence % |

---

## Local Setup & Execution

### Option 1: Run via Docker
```bash
git clone https://github.com<your-username>/<your-repo-name>.git
cd <your-repo-name>
docker build -t digitscan-cnn .
docker run -p 8000:8000 digitscan-cnn
```
Open `http://127.0.0.1:8000` in your browser.

### Option 2: Run Locally with Python
1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. Start the FastAPI server:
   ```bash
   uvicorn app:app --reload
   ```
3. Open `http://127.0.0.1:8000` in your browser.
