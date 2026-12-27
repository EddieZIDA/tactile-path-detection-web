import cv2
import numpy as np

def extract_regions(mask: np.ndarray, min_area: int = 100) -> list:
    count, _, stats, centers = cv2.connectedComponentsWithStats(
        (mask > 0).astype(np.uint8), connectivity=8
    )
    regions = []
    for label in range(1, count):
        x, y, w, h, area = stats[label].tolist()
        if area >= min_area:
            regions.append({
                "x": x, "y": y, "width": w, "height": h,
                "area_pixels": area,
                "centroid": [round(float(centers[label][0]), 1),
                             round(float(centers[label][1]), 1)]
            })
    return sorted(regions, key=lambda item: item["area_pixels"], reverse=True)

def estimate_horizontal_gaps(mask: np.ndarray, bands: int = 20) -> dict:
    width = mask.shape[1]
    edges = np.linspace(0, width, bands + 1, dtype=int)
    occupancy = []
    for i in range(bands):
        strip = mask[:, edges[i]:edges[i + 1]]
        occupancy.append(float(np.mean(strip > 0)) if strip.size else 0.0)
    return {
        "band_occupancy": [round(v, 4) for v in occupancy],
        "low_occupancy_bands": [i for i, v in enumerate(occupancy) if v < 0.02],
        "interpretation": "Indicateur exploratoire dépendant de l'orientation et du cadrage."
    }
