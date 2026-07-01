from flask import Blueprint, jsonify
from flask import request
from flask_jwt_extended import jwt_required, get_jwt_identity

from services.profile_service import get_profile

from services.profile_service import (
    get_profile,
    update_profile,
)
from services.profile_service import (
    get_profile,
    update_profile,
    change_password,
)
profile_bp = Blueprint(
    "profile",
    __name__,
)

@profile_bp.route("", methods=["GET"])
@profile_bp.route("/", methods=["GET"])
@jwt_required()
def profile():

    user_id = get_jwt_identity()

    return jsonify(
        get_profile(int(user_id))
    )

@profile_bp.route("/", methods=["PUT"])
@jwt_required()
def update():

    user_id = int(get_jwt_identity())

    data = request.get_json()

    return jsonify(
        update_profile(
            user_id,
            data,
        )
    )
@profile_bp.route("/change-password", methods=["PUT"])
@jwt_required()
def password():

    user_id = int(get_jwt_identity())

    data = request.get_json()

    return jsonify(
        change_password(
            user_id,
            data,
        )
    )