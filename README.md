# Contactos App

Aplicacion CRUD de contactos con React, Python Flask y MongoDB.

## Requisitos

- Node.js 20 o superior para el frontend
- Python 3.10 o superior para el backend
- MongoDB local o una cadena de conexion de MongoDB Atlas

## Configurar backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

El archivo `backend/.env` debe tener la conexion a MongoDB:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/contactos_app
MONGO_DB=contactos_app
```

Para MongoDB Atlas, reemplaza `MONGO_URI` por tu cadena de conexion.

## Configurar frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend consume la API en `http://localhost:4000/api/contactos`.

## Endpoints

- `GET /api/contactos`
- `GET /api/contactos/:id`
- `POST /api/contactos`
- `PUT /api/contactos/:id`
- `DELETE /api/contactos/:id`
