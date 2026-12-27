import mahotas
import numpy as np

NAMES = [
    "angular_second_moment", "contrast", "correlation", "variance",
    "inverse_difference_moment", "sum_average", "sum_variance",
    "sum_entropy", "entropy", "difference_variance",
    "difference_entropy", "info_correlation_1", "info_correlation_2",
]

def extract_haralick_features(gray: np.ndarray) -> dict:
    if gray.ndim != 2:
        raise ValueError("GLCM expects a grayscale image.")
    quantized = (gray.astype(np.uint8) // 16).astype(np.uint8)
    values = mahotas.features.haralick(quantized, return_mean=True)
    return {name: float(value) for name, value in zip(NAMES, values)}
