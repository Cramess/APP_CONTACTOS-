from config.db import obtener_db


def contactos_collection():
    return obtener_db()["contactos"]
