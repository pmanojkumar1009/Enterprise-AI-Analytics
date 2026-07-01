from flask import Blueprint, jsonify, request
from auth.decorators import role_required

from services.admin_service import (
    get_pending_users,
    approve_user,
    get_all_users,
)

admin_bp = Blueprint("admin", __name__)


# ===========================
# Pending Users
# ===========================

@admin_bp.route("/pending-users", methods=["GET"])
@role_required(["Admin", "Super Admin"])
def pending_users():

    return jsonify(
        get_pending_users()
    )


# ===========================
# Approve User
# ===========================

@admin_bp.route("/approve/<int:user_id>", methods=["PUT"])
@role_required(["Admin", "Super Admin"])
def approve(user_id):

    data = request.get_json()

    result = approve_user(
        user_id=user_id,
        role_id=data["role_id"],
        department=data["department"],
        company_name=data["company_name"],
    )

    return jsonify(result)


# ===========================
# All Approved Users
# ===========================

@admin_bp.route("/users", methods=["GET"])
@role_required(["Admin", "Super Admin"])
def users():

    return jsonify(
        get_all_users()
    )