from flask import Blueprint, jsonify, request
from services.sales_performance_service import (
    get_order_status_analysis,
    get_country_analysis,
    get_state_analysis,
    get_brand_analysis,
    get_seller_analysis,
    get_shipping_analysis,
    get_discount_analysis,
    get_tax_analysis,
    get_sales_performance_insights,
)

sales_performance_bp = Blueprint("sales_performance", __name__)


@sales_performance_bp.route("/order-status")
def order_status():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_order_status_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/country")
def country():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_country_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/state")
def state():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_state_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/brand")
def brand():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_brand_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/seller")
def seller():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_seller_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/shipping")
def shipping():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_shipping_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/discount")
def discount():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_discount_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/tax")
def tax():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_tax_analysis(
            state,
            category,
            date_range,
        )
    )


@sales_performance_bp.route("/insights")
def insights():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_sales_performance_insights(
            state,
            category,
            date_range,
        )
    )
