# Tactile Path Detection — Web MVP

**A computer vision project for detecting and analyzing tactile paving surfaces to improve pedestrian accessibility.**

## 1. Project Overview

Tactile Path Detection is a web-based computer vision application designed to explore the detection and analysis of tactile paving surfaces, particularly:

- **Guiding tactile paving:** surfaces with parallel raised bars.
- **Warning tactile paving:** surfaces with raised domes.

The project aims to analyze pavement images, identify candidate regions, extract texture information, and eventually detect interruptions in tactile paths.

The current version is an initial functional prototype. Further development will focus on dataset preparation, image processing improvements, and model validation.

## 2. Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Data Visualization | Recharts |
| Backend | Python, FastAPI |
| Image Processing | OpenCV, NumPy |
| Texture Analysis | Mahotas (GLCM / Haralick features) |
| Testing | Pytest |

## 3. Current Features

- Image upload and analysis through a web interface.
- Image preprocessing using OpenCV.
- Candidate region segmentation using Otsu thresholding.
- Texture feature extraction using Haralick descriptors.
- Connected-component region extraction.
- Experimental continuity indicator.
- Visualization of the original image, processed image, segmentation mask, and detected regions.
- REST API for communication between the frontend and backend.

## 4. Project Architecture

```text
tactile-path-detection/
│
├── frontend/                 # React + TypeScript application
│
├── backend/                  # FastAPI application
│   ├── app/
│   │   ├── api/
│   │   └── services/
│   ├── tests/
│   └── requirements.txt
│
├── data/                     # Image datasets
│   ├── raw/
│   ├── processed/
│   └── annotations/
│
├── notebooks/                # Image analysis experiments
│
├── docs/                     # Technical documentation
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

### Backend Setup

Open a terminal:

```bash
cd backend

# Create a virtual environment
python -m venv .venv

# Activate on Windows
.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the API
uvicorn app.main:app --reload
```

Backend API: http://127.0.0.1:8000

Interactive API documentation: http://127.0.0.1:8000/docs

### Frontend Setup

Open a second terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend application: http://localhost:5173

## 6. Running Tests

From the backend directory:

```bash
cd backend
pytest
```

## 7. Development Roadmap

The project will be developed progressively through the following stages:

- [ ] Dataset collection and exploration.
- [ ] Image annotation and dataset organization.
- [ ] Image preprocessing optimization.
- [ ] Local texture analysis and feature extraction.
- [ ] Improvement of segmentation methods.
- [ ] Guiding and warning tactile paving classification.
- [ ] Detection of path interruptions and anomalies.
- [ ] Evaluation using appropriate computer vision metrics.
- [ ] Frontend and backend integration improvements.

## 8. Scientific Limitations

**Important:** This MVP is a functional starter, not a scientifically validated tactile-paving detector.

The current implementation has several limitations:

- Otsu thresholding identifies candidate regions based on pixel intensity; it does not semantically recognize tactile paving.
- Haralick features are extracted globally in the initial version rather than independently for each candidate region.
- The continuity indicator is experimental and should not be interpreted as a reliable accessibility measurement.
- Guiding/warning classification and interruption detection are not yet validated.

Reliable detection will require an annotated dataset, more robust image-analysis methods, and quantitative evaluation on unseen images.

## 9. Project Status

<em>Early development — Web MVP / Experimental prototype.</em>

The current priority is to establish a reliable image-analysis pipeline before moving toward more advanced classification and detection methods.

---

**Project:** Tactile Path Detection  
**Domain:** Computer Vision · Image Processing · Accessibility  
**Type:** Academic / Engineering Project