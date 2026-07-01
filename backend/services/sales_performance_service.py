import pandas as pd
from database.db import engine
from utils.filter_builder import build_filters


def get_order_status_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        OrderStatus AS "OrderStatus",
        COUNT(*) AS order_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY OrderStatus
    ORDER BY order_count DESC
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")


def get_country_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        Country AS "Country",
        COUNT(*) AS order_count,
        COUNT(DISTINCT CustomerID) AS customer_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY Country
    ORDER BY total_revenue DESC
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")


def get_state_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        State AS "State",
        COUNT(*) AS order_count,
        COUNT(DISTINCT CustomerID) AS customer_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY State
    ORDER BY total_revenue DESC
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")


def get_brand_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        Brand AS "Brand",
        COUNT(*) AS order_count,
        COUNT(DISTINCT ProductID) AS product_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY Brand
    ORDER BY total_revenue DESC
    LIMIT 20
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")


def get_seller_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        SellerID AS "SellerID",
        COUNT(*) AS order_count,
        COUNT(DISTINCT CustomerID) AS customer_count,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value
    FROM amazon_orders
    {where_clause}
    GROUP BY SellerID
    ORDER BY total_revenue DESC
    LIMIT 20
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")


def get_shipping_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        ROUND(SUM(ShippingCost), 2) AS total_shipping,
        ROUND(AVG(ShippingCost), 2) AS avg_shipping,
        ROUND(SUM(ShippingCost) / SUM(TotalAmount) * 100, 2) AS shipping_percentage,
        COUNT(*) AS order_count
    FROM amazon_orders
    {where_clause}
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")[0] if not df.empty else {}


def get_discount_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        ROUND(SUM(Discount), 2) AS total_discount,
        ROUND(AVG(Discount), 2) AS avg_discount,
        ROUND(SUM(Discount) / SUM(TotalAmount) * 100, 2) AS discount_percentage,
        COUNT(*) AS order_count,
        COUNT(CASE WHEN Discount > 0 THEN 1 END) AS discounted_orders
    FROM amazon_orders
    {where_clause}
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")[0] if not df.empty else {}


def get_tax_analysis(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    query = f"""
    SELECT
        ROUND(SUM(Tax), 2) AS total_tax,
        ROUND(AVG(Tax), 2) AS avg_tax,
        ROUND(SUM(Tax) / SUM(TotalAmount) * 100, 2) AS tax_percentage,
        COUNT(*) AS order_count
    FROM amazon_orders
    {where_clause}
    """
    
    df = pd.read_sql(query, engine, params=params)
    return df.to_dict(orient="records")[0] if not df.empty else {}


def get_sales_performance_insights(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)
    
    # Get overall stats
    stats_query = f"""
    SELECT
        COUNT(*) AS total_orders,
        COUNT(DISTINCT CustomerID) AS total_customers,
        ROUND(SUM(TotalAmount), 2) AS total_revenue,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value,
        ROUND(SUM(Discount), 2) AS total_discount,
        ROUND(SUM(ShippingCost), 2) AS total_shipping,
        ROUND(SUM(Tax), 2) AS total_tax
    FROM amazon_orders
    {where_clause}
    """
    
    stats_df = pd.read_sql(stats_query, engine, params=params)
    stats = stats_df.to_dict(orient="records")[0] if not stats_df.empty else {}
    
    # Get top performing state
    top_state_query = f"""
    SELECT State AS "State", ROUND(SUM(TotalAmount), 2) AS revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY State
    ORDER BY revenue DESC
    LIMIT 1
    """
    
    top_state_df = pd.read_sql(top_state_query, engine, params=params)
    top_state = top_state_df.to_dict(orient="records")[0] if not top_state_df.empty else {}
    
    # Get top performing brand
    top_brand_query = f"""
    SELECT Brand AS "Brand", ROUND(SUM(TotalAmount), 2) AS revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY Brand
    ORDER BY revenue DESC
    LIMIT 1
    """
    
    top_brand_df = pd.read_sql(top_brand_query, engine, params=params)
    top_brand = top_brand_df.to_dict(orient="records")[0] if not top_brand_df.empty else {}
    
    # Generate insights
    insights = []
    
    if stats:
        insights.append({
            "type": "revenue",
            "title": "Total Revenue",
            "value": f"${stats.get('total_revenue', 0):,.2f}",
            "description": f"Generated from {stats.get('total_orders', 0)} orders across {stats.get('total_customers', 0)} customers"
        })
        
        insights.append({
            "type": "order_value",
            "title": "Average Order Value",
            "value": f"${stats.get('avg_order_value', 0):,.2f}",
            "description": "Average revenue per transaction"
        })
    
    if top_state:
        insights.append({
            "type": "state",
            "title": "Top Performing Region",
            "value": top_state.get('State', 'N/A'),
            "description": f"Highest revenue state with ${top_state.get('revenue', 0):,.2f}"
        })
    
    if top_brand:
        insights.append({
            "type": "brand",
            "title": "Top Brand",
            "value": top_brand.get('Brand', 'N/A'),
            "description": f"Highest revenue brand with ${top_brand.get('revenue', 0):,.2f}"
        })
    
    if stats and stats.get('total_discount', 0) > 0:
        discount_pct = (stats.get('total_discount', 0) / stats.get('total_revenue', 1)) * 100
        insights.append({
            "type": "discount",
            "title": "Total Discounts",
            "value": f"${stats.get('total_discount', 0):,.2f}",
            "description": f"Representing {discount_pct:.1f}% of total revenue"
        })
    
    return insights
