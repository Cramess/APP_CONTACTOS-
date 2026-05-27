from flask import Blueprint, jsonify, request

from controllers.contactos_controller import (
    actualizar_contacto,
    crear_contacto,
    eliminar_contacto,
    listar_contactos,
    obtener_contacto,
)

contactos_bp = Blueprint("contactos", __name__)


@contactos_bp.get("")
def listar():
    return jsonify(listar_contactos())


@contactos_bp.get("/<contacto_id>")
def obtener(contacto_id):
    contacto, error = obtener_contacto(contacto_id)
    if error:
        message, status = error
        return jsonify({"message": message}), status

    return jsonify(contacto)


@contactos_bp.post("")
def crear():
    contacto, error = crear_contacto(request.get_json() or {})
    if error:
        message, status = error
        return jsonify({"message": message}), status

    return jsonify(contacto), 201


@contactos_bp.put("/<contacto_id>")
def actualizar(contacto_id):
    contacto, error = actualizar_contacto(contacto_id, request.get_json() or {})
    if error:
        message, status = error
        return jsonify({"message": message}), status

    return jsonify(contacto)


@contactos_bp.delete("/<contacto_id>")
def eliminar(contacto_id):
    message, status = eliminar_contacto(contacto_id)
    return jsonify({"message": message}), status
