import numpy as np
from app.services.pipeline import run_pipeline

def test_pipeline():
    image = np.zeros((128, 128, 3), dtype=np.uint8)
    image[:, 40:85] = 180
    result = run_pipeline(image)
    assert result["mask"].shape == (128, 128)
    assert len(result["features"]) == 13
    assert isinstance(result["regions"], list)
