from flask import Blueprint, jsonify, request

from services.revenue_service import (
    get_revenue_kpis,
    get_revenue_trend,
    get_revenue_by_state,
    get_payment_distribution,
    get_revenue_by_category,
    get_top_products,
    get_recent_transactions,
    get_revenue_forecast,
)

revenue_bp = Blueprint("revenue", __name__)


@revenue_bp.route("/kpis")
def revenue_kpis():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_revenue_kpis(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/trend")
def revenue_trend():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_revenue_forecast(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/state")
def revenue_state():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_revenue_by_state(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/payments")
def payment_distribution():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_payment_distribution(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/category")
def revenue_category():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_revenue_by_category(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/top-products")
def top_products():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_top_products(
            state,
            category,
            date_range,
        )
    )


@revenue_bp.route("/recent")
def recent_transactions():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_recent_transactions(
            state,
            category,
            date_range,
        )
    )

