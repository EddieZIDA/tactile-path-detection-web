import cv2
import numpy as np

def segment_candidates(gray: np.ndarray) -> np.ndarray:
    if gray.ndim != 2:
        raise ValueError("Expected grayscale image.")
    _, mask = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 5))
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
    return cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
