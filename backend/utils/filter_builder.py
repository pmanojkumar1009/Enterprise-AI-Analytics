from datetime import datetime, timedelta


def build_filters(state, category, date_range):

    conditions = []
    params = {}

    # ==========================
    # State Filter
    # ==========================

    if state and state != "All":

        conditions.append(
            "State = :state"
        )

        params["state"] = state

    # ==========================
    # Category Filter
    # ==========================

    if category and category != "All":

        conditions.append(
            "Category = :category"
        )

        params["category"] = category

    # ==========================
    # Date Filter
    # ==========================

    if date_range == "Last 30 Days":

        conditions.append("""
            OrderDate >= (
                SELECT MAX(OrderDate)
                FROM amazon_orders
            ) - INTERVAL '30 days'
        """)

    elif date_range == "Last 90 Days":

        conditions.append("""
            OrderDate >= (
                SELECT MAX(OrderDate)
                FROM amazon_orders
            ) - INTERVAL '90 days'
        """)

    elif date_range == "Last Year":

        conditions.append("""
            OrderDate >= (
                SELECT MAX(OrderDate)
                FROM amazon_orders
            ) - INTERVAL '1 year'
        """)

    return conditions, params