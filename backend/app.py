import os

from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS

from config.db import conectar_db
from routes.contactos_routes import contactos_bp

load_dotenv()


def crear_app():
    app = Flask(__name__)
    app.url_map.strict_slashes = False
    CORS(app)

    conectar_db()

    app.register_blueprint(contactos_bp, url_prefix="/api/contactos")

    @app.get("/")
    def home():
        return jsonify({"message": "API de Contactos funcionando con Python"})

    return app


app = crear_app()


if __name__ == "__main__":
    port = int(os.getenv("PORT", 4000))
    app.run(host="0.0.0.0", port=port, debug=True)
