import pandas as pd
import numpy as np
from dateutil.relativedelta import relativedelta
from sqlalchemy import text
from database.db import engine
from utils.filter_builder import build_filters



def get_revenue_trend(state, category, date_range):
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
        ROUND(
            SUM(TotalAmount),
            2
        ) AS revenue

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


def get_revenue_by_state(state, category, date_range):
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
        ROUND(SUM(TotalAmount),2) AS revenue

    FROM amazon_orders

    {where_clause}

    GROUP BY State

    ORDER BY revenue DESC;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_payment_distribution(state, category, date_range):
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
        PaymentMethod AS payment_type,
        COUNT(*) AS total

    FROM amazon_orders

    {where_clause}

    GROUP BY PaymentMethod

    ORDER BY total DESC;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_revenue_kpis(state, category, date_range):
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
        ROUND(SUM(TotalAmount),2) AS total_revenue,
        COUNT(DISTINCT OrderID) AS total_orders,
        ROUND(AVG(TotalAmount), 2) AS avg_order_value,
        COUNT(DISTINCT CustomerID) AS total_customers

    FROM amazon_orders

    {where_clause};
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.iloc[0].to_dict()


def get_revenue_by_category(state, category, date_range):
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
        Category AS product_category_name,
        ROUND(SUM(TotalAmount), 2) AS revenue

    FROM amazon_orders

    {where_clause}

    GROUP BY Category

    ORDER BY revenue DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_top_products(state, category, date_range):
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
        ProductName AS product_category_name,
        COUNT(*) AS total_orders,
        ROUND(SUM(TotalAmount), 2) AS revenue

    FROM amazon_orders

    {where_clause}

    GROUP BY ProductName

    ORDER BY revenue DESC

    LIMIT 10;
    """

    df = pd.read_sql(
        text(query),
        engine,
        params=params,
    )

    return df.to_dict(orient="records")


def get_recent_transactions(state, category, date_range):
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
        Category AS product_category_name,
        ROUND(TotalAmount, 2) AS payment,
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


def get_revenue_forecast(state, category, date_range):
    conditions, params = build_filters(state, category, date_range)
    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    query = f"""
    SELECT
        DATE_TRUNC('month', OrderDate) AS date,
        ROUND(SUM(TotalAmount), 2) AS revenue
    FROM amazon_orders
    {where_clause}
    GROUP BY DATE_TRUNC('month', OrderDate)
    ORDER BY DATE_TRUNC('month', OrderDate);
    """
    try:
        df = pd.read_sql(text(query), engine, params=params)
        if df.empty or len(df) < 6:
            result = []
            for _, row in df.iterrows():
                result.append({
                    "month": row["date"].strftime("%b %Y"),
                    "revenue": float(row["revenue"]),
                    "forecast": float(row["revenue"]),
                    "forecastLower": float(row["revenue"]),
                    "forecastUpper": float(row["revenue"]),
                    "isForecast": False
                })
            return result
        
        y = df["revenue"].astype(float).values
        n_hist = len(y)
        t = np.arange(n_hist)
        
        # Fit linear trend
        slope, intercept = np.polyfit(t, y, 1)
        trend = slope * t + intercept
        
        # Calculate monthly seasonal factors (multiplicative)
        trend_clean = np.where(trend <= 0, 1.0, trend)
        ratios = y / trend_clean
        
        df["month_num"] = df["date"].dt.month
        df["ratio"] = ratios
        
        seasonal_means = df.groupby("month_num")["ratio"].mean().to_dict()
        for m in range(1, 13):
            if m not in seasonal_means:
                seasonal_means[m] = 1.0
                
        mean_seasonal = sum(seasonal_means.values()) / 12.0
        for m in seasonal_means:
            seasonal_means[m] /= mean_seasonal
            
        # Calculate standard deviation of residuals
        fitted = trend * np.array([seasonal_means[m] for m in df["month_num"]])
        residuals = y - fitted
        std_residual = np.std(residuals) if len(residuals) > 1 else 0
        if std_residual == 0:
            std_residual = np.mean(y) * 0.1
            
        result = []
        
        last_date = None
        for i, row in df.iterrows():
            last_date = row["date"]
            month_str = last_date.strftime("%b %Y")
            val = float(row["revenue"])
            result.append({
                "month": month_str,
                "revenue": val,
                "forecast": val,
                "forecastLower": val,
                "forecastUpper": val,
                "isForecast": False
            })
            
        for step in range(1, 7):
            future_t = n_hist + step - 1
            future_date = last_date + relativedelta(months=step)
            month_num = future_date.month
            month_str = future_date.strftime("%b %Y")
            
            trend_val = slope * future_t + intercept
            if trend_val < 0:
                trend_val = max(0.0, trend_val)
                
            seasonal_factor = seasonal_means[month_num]
            forecast_val = trend_val * seasonal_factor
            
            uncertainty = 1.96 * std_residual * np.sqrt(1 + step / 3.0)
            lower_bound = max(0.0, forecast_val - uncertainty)
            upper_bound = forecast_val + uncertainty
            
            result.append({
                "month": month_str,
                "revenue": None,
                "forecast": round(forecast_val, 2),
                "forecastLower": round(lower_bound, 2),
                "forecastUpper": round(upper_bound, 2),
                "isForecast": True
            })
            
        return result
    except Exception as e:
        print(f"Error in forecasting: {e}")
        return []

