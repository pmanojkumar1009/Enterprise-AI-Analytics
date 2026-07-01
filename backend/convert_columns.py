from database.db import engine
from sqlalchemy import text

def main():
    columns_to_convert = ["totalamount", "unitprice", "discount", "tax", "shippingcost"]
    
    with engine.connect() as conn:
        with conn.begin():
            for col in columns_to_convert:
                print(f"Converting column '{col}' to numeric...")
                conn.execute(text(f'ALTER TABLE amazon_orders ALTER COLUMN "{col}" TYPE numeric;'))
                
    print("Column data types converted to numeric successfully!")

if __name__ == "__main__":
    main()
