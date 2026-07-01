from flask import Blueprint, jsonify
from services.notification_service import (
    get_notifications,
    mark_all_as_read,
    mark_as_read
)

notifications_bp = Blueprint("notifications", __name__)

@notifications_bp.route("/", methods=["GET"])
def list_notifications():
    data = get_notifications()
    return jsonify(data)

@notifications_bp.route("/read-all", methods=["POST"])
def read_all():
    success = mark_all_as_read()
    return jsonify({"success": success})

@notifications_bp.route("/read/<int:notif_id>", methods=["POST"])
def read_single(notif_id):
    success = mark_as_read(notif_id)
    return jsonify({"success": success})
