from flask import Blueprint, jsonify, request
from auth.decorators import role_required

from services.settings_service import (
    get_settings,
    update_settings,
)

settings_bp = Blueprint(
    "settings",
    __name__,
)


@settings_bp.route("", methods=["GET"])
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def settings():

    return jsonify(
        get_settings()
    )


@settings_bp.route("", methods=["PUT"])
@role_required(["Admin", "Super Admin"])
def update():

    data = request.get_json()

    return jsonify(
        update_settings(data)
    )