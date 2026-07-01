import pandas as pd
from sqlalchemy import create_engine

# Read Amazon CSV
df = pd.read_csv(
    r"C:\Users\manoj\Downloads\amazon dataset\Amazon.csv"
)

print(df.head())

# PostgreSQL connection
engine = create_engine(
    "postgresql://postgres:Manojkumar%402004@localhost:5432/enterprise_ai_amazon"
)
# Import to PostgreSQL
df.to_sql(
    "amazon_orders",
    engine,
    if_exists="replace",
    index=False
)

print("✅ Amazon dataset imported successfully!")