from flask import Blueprint, jsonify, request
from services.search_service import global_search
from auth.decorators import role_required

search_bp = Blueprint("search", __name__)


@search_bp.route("/global")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def global_search_route():
    query = request.args.get("q", "")
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        global_search(
            query,
            state,
            category,
            date_range,
        )
    )
