import os

from pymongo import MongoClient

cliente = None
db = None


def conectar_db():
    global cliente, db

    mongo_uri = os.getenv("MONGO_URI")
    if not mongo_uri:
        raise RuntimeError("MONGO_URI no esta configurado en el archivo .env")

    cliente = MongoClient(mongo_uri)
    db_name = os.getenv("MONGO_DB", "contactos_app")
    db = cliente[db_name]

    cliente.admin.command("ping")
    print("MongoDB conectado")

    return db


def obtener_db():
    if db is None:
        return conectar_db()

    return db
