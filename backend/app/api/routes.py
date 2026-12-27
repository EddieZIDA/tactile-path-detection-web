import base64
import cv2
import numpy as np
from fastapi import APIRouter, File, HTTPException, UploadFile
from app.services.pipeline import run_pipeline

router = APIRouter()

def encode_png(image):
    ok, buffer = cv2.imencode(".png", image)
    if not ok:
        raise RuntimeError("Image encoding failed")
    return base64.b64encode(buffer.tobytes()).decode("ascii")

@router.get("/health")
def health():
    return {"status": "ok"}

@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    if file.content_type not in {"image/jpeg", "image/png", "image/webp"}:
        raise HTTPException(415, "Formats acceptés : PNG, JPG, WEBP.")
    content = await file.read()
    if not content:
        raise HTTPException(400, "Fichier vide.")
    if len(content) > 12 * 1024 * 1024:
        raise HTTPException(413, "Taille maximale : 12 Mo.")
    image = cv2.imdecode(np.frombuffer(content, np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        raise HTTPException(400, "Image illisible.")
    try:
        result = run_pipeline(image)
        return {
            "filename": file.filename or "image",
            "width": int(image.shape[1]), "height": int(image.shape[0]),
            "images": {
                "original": encode_png(image),
                "preprocessed": encode_png(result["preprocessed"]),
                "mask": encode_png(result["mask"]),
                "overlay": encode_png(result["overlay"]),
            },
            "features": result["features"],
            "regions": result["regions"],
            "continuity": result["continuity"],
            "method_notes": result["method_notes"],
        }
    except Exception as exc:
        raise HTTPException(500, f"Erreur de traitement : {exc}") from exc
