from datetime import datetime, timezone

from bson import ObjectId
from pymongo import DESCENDING
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError

from models.contacto import contactos_collection


def serializar_contacto(contacto):
    contacto["_id"] = str(contacto["_id"])
    for campo in ["created_at", "updated_at"]:
        if campo in contacto and contacto[campo]:
            contacto[campo] = contacto[campo].isoformat()
    return contacto


def id_valido(contacto_id):
    return ObjectId.is_valid(contacto_id)


def validar_contacto(data):
    requeridos = ["nombre", "email", "telefono"]
    faltantes = [campo for campo in requeridos if not data.get(campo)]

    if faltantes:
        return f"Campos obligatorios: {', '.join(faltantes)}"

    return None


def listar_contactos():
    contactos = contactos_collection().find().sort("created_at", DESCENDING)
    return [serializar_contacto(contacto) for contacto in contactos]


def obtener_contacto(contacto_id):
    if not id_valido(contacto_id):
        return None, ("ID de contacto invalido", 400)

    contacto = contactos_collection().find_one({"_id": ObjectId(contacto_id)})
    if not contacto:
        return None, ("Contacto no encontrado", 404)

    return serializar_contacto(contacto), None


def crear_contacto(data):
    error = validar_contacto(data)
    if error:
        return None, (error, 400)

    contacto = {
        "nombre": data.get("nombre", "").strip(),
        "email": data.get("email", "").strip().lower(),
        "telefono": data.get("telefono", "").strip(),
        "direccion": data.get("direccion", "").strip(),
        "notas": data.get("notas", "").strip(),
        "created_at": datetime.now(timezone.utc),
        "updated_at": datetime.now(timezone.utc),
    }

    try:
        contactos_collection().create_index("email", unique=True)
        resultado = contactos_collection().insert_one(contacto)
    except DuplicateKeyError:
        return None, ("Ya existe un contacto con ese correo", 409)

    contacto["_id"] = str(resultado.inserted_id)
    return contacto, None


def actualizar_contacto(contacto_id, data):
    if not id_valido(contacto_id):
        return None, ("ID de contacto invalido", 400)

    error = validar_contacto(data)
    if error:
        return None, (error, 400)

    datos_actualizados = {
        "nombre": data.get("nombre", "").strip(),
        "email": data.get("email", "").strip().lower(),
        "telefono": data.get("telefono", "").strip(),
        "direccion": data.get("direccion", "").strip(),
        "notas": data.get("notas", "").strip(),
        "updated_at": datetime.now(timezone.utc),
    }

    try:
        contacto = contactos_collection().find_one_and_update(
            {"_id": ObjectId(contacto_id)},
            {"$set": datos_actualizados},
            return_document=ReturnDocument.AFTER,
        )
    except DuplicateKeyError:
        return None, ("Ya existe un contacto con ese correo", 409)

    if not contacto:
        return None, ("Contacto no encontrado", 404)

    return serializar_contacto(contacto), None


def eliminar_contacto(contacto_id):
    if not id_valido(contacto_id):
        return "ID de contacto invalido", 400

    resultado = contactos_collection().delete_one({"_id": ObjectId(contacto_id)})
    if resultado.deleted_count == 0:
        return "Contacto no encontrado", 404

    return "Contacto eliminado correctamente", 200
