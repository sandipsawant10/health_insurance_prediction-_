# Insurance Prediction

Full-stack application for insurance premium prediction:

- **Backend:** FastAPI
- **Frontend:** Vite + React + TypeScript

## Folder Structure

```
insurance_prediction/
├── backend/
│   ├── app.py
│   ├── model/
│   ├── schema/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── .venv/
```

## Prerequisites

- Python 3.10+
- Node.js 18+

## Backend Setup & Run

From the project root:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

API Docs: http://localhost:8000/docs

## Frontend Setup & Run

From the project root:

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

## Run Full Project

Open two terminals from the project root:

**Terminal 1 (Backend):**

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 (Frontend):**

```bash
cd frontend
npm install
npm run dev
```

## Notes

- Backend dependencies: [backend/requirements.txt](backend/requirements.txt)
- Frontend dependencies: [frontend/package.json](frontend/package.json)
