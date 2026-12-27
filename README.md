# Tactile Path Detection — Web MVP

## Stack
- Frontend: React, TypeScript, Vite, Recharts
- Backend: FastAPI
- Vision: OpenCV, NumPy, Mahotas

## Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API docs: http://127.0.0.1:8000/docs

## Frontend (second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Tests
```bash
cd backend
pytest
```

## Scientific limitation
This is a functional starter, not a validated tactile-paving detector. Otsu creates intensity-based candidate regions; it does not identify tactile paving. Haralick features are global in this first version. Guiding/warning classification and interruption detection require annotated data, a validated method, and evaluation.
