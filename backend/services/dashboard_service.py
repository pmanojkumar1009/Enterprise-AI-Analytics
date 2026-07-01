import pandas as pd
from sqlalchemy import text
from database.db import engine
from utils.filter_builder import build_filters


def get_dashboard_kpis(state, category, date_range):
    conditions, params = build_filters(
        state,
        category,
        date_range,
    )

    where_clause = ""

    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    revenue_query = f"""
    SELECT
        ROUND(SUM(TotalAmount),2) AS revenue

    FROM amazon_orders

    {where_clause}
    """

    orders_query = f"""
    SELECT
        COUNT(DISTINCT OrderID) AS orders

    FROM amazon_orders

    {where_clause}
    """

    customers_query = f"""
    SELECT
        COUNT(DISTINCT CustomerID) AS customers

    FROM amazon_orders

    {where_clause}
    """

    avg_query = f"""
    SELECT
        ROUND(AVG(TotalAmount),2) AS average_payment

    FROM amazon_orders

    {where_clause}
    """

    revenue = pd.read_sql(
        text(revenue_query),
        engine,
        params=params,
    ).iloc[0]["revenue"]

    orders = pd.read_sql(
        text(orders_query),
        engine,
        params=params,
    ).iloc[0]["orders"]

    customers = pd.read_sql(
        text(customers_query),
        engine,
        params=params,
    ).iloc[0]["customers"]

    average = pd.read_sql(
        text(avg_query),
        engine,
        params=params,
    ).iloc[0]["average_payment"]

    return {
        "revenue": float(revenue or 0),
        "orders": int(orders or 0),
        "customers": int(customers or 0),
        "average_payment": float(average or 0),
    }


def get_ai_insights(state, category, date_range):
    kpis = get_dashboard_kpis(
        state,
        category,
        date_range,
    )

    insights = []

    if kpis["revenue"] > 100000:
        insights.append(
            f"Revenue exceeded ${kpis['revenue']:,.2f}."
        )

    insights.append(
        f"The platform processed {kpis['orders']:,} orders."
    )

    insights.append(
        f"Average payment is ${kpis['average_payment']:.2f}."
    )

    return insights


def get_recent_orders(state, category, date_range):
    conditions, params = build_filters(
        state,
        category,
        date_range,
    )

    where_clause = ""

    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    query = f"""
    SELECT
        OrderID AS order_id,
        OrderDate AS order_purchase_timestamp,
        OrderStatus AS order_status,
        ROUND(TotalAmount, 2) AS payment

    FROM amazon_orders

    {where_clause}

    ORDER BY OrderDate DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_states():
    query = """
    SELECT DISTINCT State AS customer_state
    FROM amazon_orders
    ORDER BY State;
    """

    df = pd.read_sql(query, engine)

    return df["customer_state"].tolist()


def get_categories():
    query = """
    SELECT DISTINCT Category AS category
    FROM amazon_orders
    WHERE Category IS NOT NULL
    ORDER BY Category;
    """

    df = pd.read_sql(query, engine)

    return df["category"].tolist()


def get_revenue_by_country(state, category, date_range):
    conditions, params = build_filters(
        state,
        category,
        date_range,
    )

    where_clause = ""

    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    query = f"""
    SELECT
        Country AS country,
        ROUND(SUM(TotalAmount), 2) AS revenue,
        COUNT(DISTINCT OrderID) AS orders
    FROM amazon_orders
    {where_clause}
    GROUP BY Country
    ORDER BY revenue DESC;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


