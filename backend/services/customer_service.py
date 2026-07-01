import pandas as pd
from sqlalchemy import text
from database.db import engine
from utils.filter_builder import build_filters


def get_customer_kpis(state, category, date_range):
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
        COUNT(DISTINCT CustomerID) AS total_customers,
        COUNT(DISTINCT OrderID) AS total_orders,
        ROUND(AVG(TotalAmount), 2) AS avg_customer_spend,
        ROUND(SUM(TotalAmount), 2) AS total_revenue

    FROM amazon_orders

    {where_clause};
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.iloc[0].to_dict()


def get_customer_growth(state, category, date_range):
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
        TO_CHAR(
            DATE_TRUNC(
                'month',
                OrderDate
            ),
            'Mon YYYY'
        ) AS month,
        COUNT(DISTINCT CustomerID) AS customers

    FROM amazon_orders

    {where_clause}

    GROUP BY
        DATE_TRUNC(
            'month',
            OrderDate
        )

    ORDER BY
        DATE_TRUNC(
            'month',
            OrderDate
        );
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_customers_by_state(state, category, date_range):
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
        State AS customer_state,
        COUNT(DISTINCT CustomerID) AS customers

    FROM amazon_orders

    {where_clause}

    GROUP BY State

    ORDER BY customers DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_top_customer_cities(state, category, date_range):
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
        City AS customer_city,
        COUNT(DISTINCT CustomerID) AS customers

    FROM amazon_orders

    {where_clause}

    GROUP BY City

    ORDER BY customers DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_top_customers(state, category, date_range):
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
        CustomerID AS customer_unique_id,
        City AS customer_city,
        State AS customer_state,
        COUNT(DISTINCT OrderID) AS total_orders,
        ROUND(SUM(TotalAmount), 2) AS total_spent

    FROM amazon_orders

    {where_clause}

    GROUP BY CustomerID, City, State

    ORDER BY total_spent DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_recent_customer_transactions(state, category, date_range):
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
        City AS customer_city,
        State AS customer_state,
        TotalAmount AS payment_value,
        OrderDate AS order_purchase_timestamp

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
