from flask import Blueprint, jsonify, request

from services.customer_service import (
    get_customer_kpis,
    get_customer_growth,
    get_customers_by_state,
    get_top_customer_cities,
    get_top_customers,
    get_recent_customer_transactions,
)

customer_bp = Blueprint(
    "customers",
    __name__,
)


@customer_bp.route("/kpis")
def customer_kpis():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_customer_kpis(
            state,
            category,
            date_range,
        )
    )

@customer_bp.route("/growth")
def customer_growth():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_customer_growth(
            state,
            category,
            date_range,
        )
    )


@customer_bp.route("/state")
def customer_state():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_customers_by_state(
            state,
            category,
            date_range,
        )
    )


@customer_bp.route("/cities")
def customer_cities():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_top_customer_cities(
            state,
            category,
            date_range,
        )
    )


@customer_bp.route("/top")
def top_customers():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_top_customers(
            state,
            category,
            date_range,
        )
    )

@customer_bp.route("/recent")
def recent_customer_transactions():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_recent_customer_transactions(
            state,
            category,
            date_range,
        )
    )