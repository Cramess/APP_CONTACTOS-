# Contactos App

Aplicacion CRUD de contactos desarrollada con React en el frontend, Python Flask en el backend y MongoDB como base de datos.

Permite listar, crear, editar y eliminar contactos.

## Requisitos

- Node.js 20 o superior para el frontend
- Python 3.10 o superior para el backend
- MongoDB local o una cadena de conexion de MongoDB Atlas

## Estructura del proyecto

```txt
contactos-app/
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── pages/
│       ├── components/
│       └── services/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env
│   ├── config/
│   ├── models/
│   ├── controllers/
│   └── routes/
│
└── README.md
```

## Configurar backend con Python

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

El backend se ejecuta en:

```txt
http://localhost:4000
```

El archivo `backend/.env` debe tener la conexion a MongoDB:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/contactos_app
MONGO_DB=contactos_app
```

Para MongoDB Atlas, reemplaza `MONGO_URI` por tu cadena de conexion.

## Configurar frontend con React

```bash
cd frontend
npm.cmd install
npm.cmd run dev
```

El frontend se ejecuta en:

```txt
http://localhost:5173
```

El frontend consume la API en:

```txt
http://localhost:4000/api/contactos
```

## Endpoints del CRUD

- `GET /api/contactos`
- `GET /api/contactos/:id`
- `POST /api/contactos`
- `PUT /api/contactos/:id`
- `DELETE /api/contactos/:id`

## Tecnologias usadas

- React
- Vite
- Axios
- Python
- Flask
- PyMongo
- MongoDB
