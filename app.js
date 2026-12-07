const API_BASE = "https://digitscan.onrender.com"
  window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "http://127.0.0.1:8000"
    : window.location.origin;

// Check GET /health on load
async function checkHealth() {
  const statusEl = document.getElementById("apiStatus");
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (res.ok) {
      statusEl.style.color = "#10b981";
      statusEl.textContent = "● FastAPI Online";
    }
  } catch {
    statusEl.style.color = "#f43f5e";
    statusEl.textContent = "● API Offline";
  }
}
checkHealth();

// Setup white drawing canvas (since app.py runs ImageOps.invert)
const canvas = document.getElementById("drawPad");
const ctx = canvas.getContext("2d");
let drawing = false;

function resetCanvas() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}
resetCanvas();

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: clientX - rect.left, y: clientY - rect.top };
}

canvas.addEventListener("mousedown", (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
canvas.addEventListener("mousemove", (e) => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
window.addEventListener("mouseup", () => { drawing = false; });

canvas.addEventListener("touchstart", (e) => { e.preventDefault(); drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
canvas.addEventListener("touchmove", (e) => { e.preventDefault(); if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
window.addEventListener("touchend", () => { drawing = false; });

document.getElementById("clearPadBtn").addEventListener("click", () => {
  resetCanvas();
  document.getElementById("digitOut").textContent = "—";
  document.getElementById("confOut").textContent = "Confidence: —";
});

async function sendImageBlob(blob, filename) {
  const digitOut = document.getElementById("digitOut");
  const confOut = document.getElementById("confOut");
  confOut.textContent = "Running CNN...";

  const formData = new FormData();
  formData.append("file", blob, filename);

  try {
    const res = await fetch(`${API_BASE}/predict`, { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Prediction failed");

    digitOut.textContent = data.digit;
    confOut.textContent = `Confidence: ${data.confidence}%`;
  } catch (err) {
    digitOut.textContent = "!";
    confOut.textContent = "Error: " + err.message;
  }
}

document.getElementById("predictPadBtn").addEventListener("click", () => {
  canvas.toBlob((blob) => sendImageBlob(blob, "digit.png"), "image/png");
});

document.getElementById("fileInput").addEventListener("change", (e) => {
  if (e.target.files[0]) {
    sendImageBlob(e.target.files[0], e.target.files[0].name);
  }
});
