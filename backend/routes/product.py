from flask import Blueprint, jsonify, request
from services.product_service import (
    get_top_categories,
    get_product_kpis,
    get_top_products_detailed,
    get_product_revenue_trend,
    get_brand_analytics,
    get_category_analytics,
    get_product_ai_insights,
)

product_bp = Blueprint("product", __name__)


@product_bp.route("/categories")
def categories():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_top_categories(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/kpis")
def kpis():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_product_kpis(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/top")
def top_products():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_top_products_detailed(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/revenue")
def revenue_trend():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_product_revenue_trend(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/brands")
def brand_analytics():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_brand_analytics(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/category-analytics")
def category_analytics():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_category_analytics(
            state,
            category,
            date_range,
        )
    )


@product_bp.route("/insights")
def product_insights():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_product_ai_insights(
            state,
            category,
            date_range,
        )
    )