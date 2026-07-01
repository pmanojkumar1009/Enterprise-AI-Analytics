import pandas as pd
from sqlalchemy import text
from database.db import engine
from utils.filter_builder import build_filters


def global_search(query, state="All", category="All", date_range="All Time"):
    """
    Search across multiple fields in the amazon_orders table, respecting active filters.
    Returns results for Customer, Product, Brand, Category, Seller, State, Country, City, and Order ID.
    """
    if not query or len(query) < 2:
        return []

    conditions, params = build_filters(state, category, date_range)
    params["query"] = f"%{query}%"

    results = []

    # 1. Search by Customer
    cust_conds = ["(CustomerName ILIKE :query OR CustomerID ILIKE :query)"] + conditions
    cust_where = "WHERE " + " AND ".join(cust_conds)
    customer_query = f"""
    SELECT DISTINCT 
        'Customer' as type,
        CustomerID as id,
        CustomerName as name,
        City as location,
        State as region,
        Country as country,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_spent
    FROM amazon_orders
    {cust_where}
    GROUP BY CustomerID, CustomerName, City, State, Country
    LIMIT 10
    """
    try:
        customer_df = pd.read_sql(text(customer_query), engine, params=params)
        if not customer_df.empty:
            results.extend(customer_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Customer error: {e}")

    # 2. Search by Product
    prod_conds = ["(ProductName ILIKE :query OR ProductID ILIKE :query)"] + conditions
    prod_where = "WHERE " + " AND ".join(prod_conds)
    product_query = f"""
    SELECT DISTINCT 
        'Product' as type,
        ProductID as id,
        ProductName as name,
        Category as category,
        Brand as brand,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {prod_where}
    GROUP BY ProductID, ProductName, Category, Brand
    LIMIT 10
    """
    try:
        product_df = pd.read_sql(text(product_query), engine, params=params)
        if not product_df.empty:
            results.extend(product_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Product error: {e}")

    # 3. Search by Brand
    brand_conds = ["Brand ILIKE :query"] + conditions
    brand_where = "WHERE " + " AND ".join(brand_conds)
    brand_query = f"""
    SELECT DISTINCT 
        'Brand' as type,
        Brand as id,
        Brand as name,
        COUNT(DISTINCT ProductID) as product_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {brand_where}
    GROUP BY Brand
    LIMIT 10
    """
    try:
        brand_df = pd.read_sql(text(brand_query), engine, params=params)
        if not brand_df.empty:
            results.extend(brand_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Brand error: {e}")

    # 4. Search by Category
    cat_conds = ["Category ILIKE :query"] + conditions
    cat_where = "WHERE " + " AND ".join(cat_conds)
    category_query = f"""
    SELECT DISTINCT 
        'Category' as type,
        Category as id,
        Category as name,
        COUNT(DISTINCT ProductID) as product_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {cat_where}
    GROUP BY Category
    LIMIT 10
    """
    try:
        category_df = pd.read_sql(text(category_query), engine, params=params)
        if not category_df.empty:
            results.extend(category_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Category error: {e}")

    # 5. Search by Seller
    seller_conds = ["SellerID ILIKE :query"] + conditions
    seller_where = "WHERE " + " AND ".join(seller_conds)
    seller_query = f"""
    SELECT DISTINCT 
        'Seller' as type,
        SellerID as id,
        SellerID as name,
        COUNT(DISTINCT CustomerID) as customer_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {seller_where}
    GROUP BY SellerID
    LIMIT 10
    """
    try:
        seller_df = pd.read_sql(text(seller_query), engine, params=params)
        if not seller_df.empty:
            results.extend(seller_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Seller error: {e}")

    # 6. Search by State
    state_conds = ["State ILIKE :query"] + conditions
    state_where = "WHERE " + " AND ".join(state_conds)
    state_query = f"""
    SELECT DISTINCT 
        'State' as type,
        State as id,
        State as name,
        COUNT(DISTINCT City) as city_count,
        COUNT(DISTINCT CustomerID) as customer_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {state_where}
    GROUP BY State
    LIMIT 10
    """
    try:
        state_df = pd.read_sql(text(state_query), engine, params=params)
        if not state_df.empty:
            results.extend(state_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search State error: {e}")

    # 7. Search by Country
    country_conds = ["Country ILIKE :query"] + conditions
    country_where = "WHERE " + " AND ".join(country_conds)
    country_query = f"""
    SELECT DISTINCT 
        'Country' as type,
        Country as id,
        Country as name,
        COUNT(DISTINCT State) as state_count,
        COUNT(DISTINCT CustomerID) as customer_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {country_where}
    GROUP BY Country
    LIMIT 10
    """
    try:
        country_df = pd.read_sql(text(country_query), engine, params=params)
        if not country_df.empty:
            results.extend(country_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Country error: {e}")

    # 8. Search by City
    city_conds = ["City ILIKE :query"] + conditions
    city_where = "WHERE " + " AND ".join(city_conds)
    city_query = f"""
    SELECT DISTINCT 
        'City' as type,
        City as id,
        City as name,
        State as region,
        Country as country,
        COUNT(DISTINCT CustomerID) as customer_count,
        COUNT(*) as order_count,
        ROUND(SUM(TotalAmount), 2) as total_revenue
    FROM amazon_orders
    {city_where}
    GROUP BY City, State, Country
    LIMIT 10
    """
    try:
        city_df = pd.read_sql(text(city_query), engine, params=params)
        if not city_df.empty:
            results.extend(city_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search City error: {e}")

    # 9. Search by Order ID
    order_conds = ["OrderID ILIKE :query"] + conditions
    order_where = "WHERE " + " AND ".join(order_conds)
    order_query = f"""
    SELECT 
        'Order' as type,
        OrderID as id,
        OrderID as name,
        OrderDate as date,
        CustomerName as customer,
        ProductName as product,
        ROUND(TotalAmount, 2) as total_amount,
        OrderStatus as status
    FROM amazon_orders
    {order_where}
    LIMIT 10
    """
    try:
        order_df = pd.read_sql(text(order_query), engine, params=params)
        if not order_df.empty:
            results.extend(order_df.to_dict(orient="records"))
    except Exception as e:
        print(f"Search Order error: {e}")

    return results
