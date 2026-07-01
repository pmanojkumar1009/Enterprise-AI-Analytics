import pandas as pd
from sqlalchemy import text
from database.db import engine
from utils.filter_builder import build_filters


def get_top_categories(state, category, date_range):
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
        Category AS category,
        COUNT(*) AS total_orders

    FROM amazon_orders

    {where_clause}

    GROUP BY Category

    ORDER BY total_orders DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_product_kpis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""
    query = f"""
    SELECT
        COUNT(DISTINCT ProductID) AS total_products,
        COUNT(DISTINCT Category) AS total_categories,
        COUNT(DISTINCT Brand) AS total_brands,
        ROUND(AVG(UnitPrice), 2) AS avg_unit_price,
        ROUND(AVG(Discount), 2) AS avg_discount
    FROM amazon_orders
    {where_clause}
    """
    df = pd.read_sql(text(query), engine, params=params)
    if not df.empty:
        row = df.iloc[0]
        return {
            "total_products": int(row["total_products"] or 0),
            "total_categories": int(row["total_categories"] or 0),
            "total_brands": int(row["total_brands"] or 0),
            "avg_unit_price": float(row["avg_unit_price"] or 0.0),
            "avg_discount": float(row["avg_discount"] or 0.0)
        }
    return {
        "total_products": 0,
        "total_categories": 0,
        "total_brands": 0,
        "avg_unit_price": 0.0,
        "avg_discount": 0.0
    }


def get_top_products_detailed(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""
    query = f"""
    SELECT
        ProductID AS product_id,
        ProductName AS product_name,
        Category AS category,
        Brand AS brand,
        SUM(Quantity) AS units_sold,
        ROUND(SUM(TotalAmount), 2) AS revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY ProductID, ProductName, Category, Brand
    ORDER BY revenue DESC
    LIMIT 10
    """
    df = pd.read_sql(text(query), engine, params=params)
    return df.to_dict(orient="records")


def get_product_revenue_trend(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""
    query = f"""
    SELECT
        TO_CHAR(
            DATE_TRUNC('month', OrderDate),
            'Mon YYYY'
        ) AS month,
        ROUND(SUM(TotalAmount), 2) AS revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY DATE_TRUNC('month', OrderDate)
    ORDER BY DATE_TRUNC('month', OrderDate)
    """
    df = pd.read_sql(text(query), engine, params=params)
    return df.to_dict(orient="records")


def get_brand_analytics(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""
    query = f"""
    SELECT
        Brand AS brand,
        COUNT(*) AS order_count,
        COUNT(DISTINCT ProductID) AS product_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY Brand
    ORDER BY total_revenue DESC
    LIMIT 10
    """
    df = pd.read_sql(text(query), engine, params=params)
    return df.to_dict(orient="records")


def get_category_analytics(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""
    query = f"""
    SELECT
        Category AS category,
        COUNT(*) AS order_count,
        COUNT(DISTINCT ProductID) AS product_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY Category
    ORDER BY total_revenue DESC
    """
    df = pd.read_sql(text(query), engine, params=params)
    return df.to_dict(orient="records")


def get_product_ai_insights(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = "WHERE " + " AND ".join(conditions) if conditions else ""

    cat_query = f"""
    SELECT Category, ROUND(SUM(TotalAmount), 2) as revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY Category
    ORDER BY revenue DESC
    LIMIT 1
    """

    prod_query = f"""
    SELECT ProductName, ROUND(SUM(TotalAmount), 2) as revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY ProductName
    ORDER BY revenue DESC
    LIMIT 1
    """

    discount_query = f"""
    SELECT ROUND(AVG(Discount), 2) as avg_discount, ROUND(AVG(UnitPrice), 2) as avg_price
    FROM amazon_orders
    {where_clause}
    """

    insights = []

    try:
        cat_df = pd.read_sql(text(cat_query), engine, params=params)
        prod_df = pd.read_sql(text(prod_query), engine, params=params)
        disc_df = pd.read_sql(text(discount_query), engine, params=params)

        if not cat_df.empty:
            insights.append({
                "type": "category",
                "title": "Category Leader",
                "value": cat_df.iloc[0]["category"],
                "description": f"The top performing category is {cat_df.iloc[0]['category']} generating ${cat_df.iloc[0]['revenue']:,.2f} in revenue."
            })

        if not prod_df.empty:
            prod_name = prod_df.iloc[0]["productname"]
            if len(prod_name) > 35:
                prod_name = prod_name[:32] + "..."
            insights.append({
                "type": "product",
                "title": "Best-Selling Product",
                "value": prod_name,
                "description": f"\"{prod_df.iloc[0]['productname']}\" is the leading product by revenue, contributing ${prod_df.iloc[0]['revenue']:,.2f}."
            })

        if not disc_df.empty:
            avg_disc = disc_df.iloc[0]["avg_discount"] or 0
            avg_price = disc_df.iloc[0]["avg_price"] or 1
            disc_percent = (avg_disc / avg_price * 100) if avg_price > 0 else 0
            insights.append({
                "type": "discount",
                "title": "Pricing & Discounts",
                "value": f"{disc_percent:.1f}% Avg Discount",
                "description": f"Average discount is ${avg_disc:.2f} on an average unit price of ${avg_price:.2f}."
            })
    except Exception as e:
        print(f"Error generating insights: {e}")

    return insights
