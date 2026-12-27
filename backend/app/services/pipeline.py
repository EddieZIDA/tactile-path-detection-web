import cv2
from app.services.preprocessing import preprocess
from app.services.features import extract_haralick_features
from app.services.segmentation import segment_candidates
from app.services.detection import extract_regions, estimate_horizontal_gaps

def run_pipeline(image_bgr):
    gray, enhanced = preprocess(image_bgr)
    features = extract_haralick_features(gray)
    mask = segment_candidates(enhanced)
    regions = extract_regions(mask)
    overlay = image_bgr.copy()
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    cv2.drawContours(overlay, contours, -1, (0, 220, 90), 2)
    return {
        "preprocessed": enhanced, "mask": mask,
        "overlay": overlay,
        "features": features, "regions": regions,
        "continuity": estimate_horizontal_gaps(mask),
        "method_notes": [
            "Otsu segmente selon l'intensité, pas selon la fonction tactile.",
            "Haralick est calculé globalement sur l'image.",
            "La distinction guidage / éveil nécessite des images annotées.",
            "La continuité est un indicateur exploratoire, pas une détection validée.",
        ],
    }
