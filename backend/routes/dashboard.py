from flask import Blueprint, jsonify, request
from auth.decorators import role_required

from services.dashboard_service import (
    get_dashboard_kpis,
    get_ai_insights,
    get_recent_orders,
    get_states,
    get_categories,
    get_revenue_by_country,
)


dashboard_bp = Blueprint("dashboard", __name__)


# ==========================
# Dashboard KPIs
# ==========================

@dashboard_bp.route("/kpis")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def dashboard_kpis():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_dashboard_kpis(
            state,
            category,
            date_range,
        )
    )


# ==========================
# AI Insights
# ==========================

@dashboard_bp.route("/insights")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def dashboard_insights():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_ai_insights(
            state,
            category,
            date_range,
        )
    )


# ==========================
# Recent Orders
# ==========================

@dashboard_bp.route("/recent-orders")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def recent_orders():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_recent_orders(
            state,
            category,
            date_range,
        )
    )

# ==========================
# States
# ==========================

@dashboard_bp.route("/states")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def states():
    return jsonify(get_states())


# ==========================
# Categories
# ==========================

@dashboard_bp.route("/categories")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def categories():
    return jsonify(get_categories())


# ==========================
# Countries
# ==========================

@dashboard_bp.route("/countries")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def countries():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_revenue_by_country(
            state,
            category,
            date_range,
        )
    )
