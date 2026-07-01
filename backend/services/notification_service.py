import random
from sqlalchemy import text
from database.db import engine

def get_notifications():
    """
    Fetch notifications from the database.
    Occasionally simulates a new live alert to keep the analytics portal active and dynamic.
    """
    try:
        # 1. Periodically simulate a new notification (approx. 25% chance per request)
        if random.random() < 0.25:
            generate_live_notification()

        # 2. Fetch notifications ordered by creation time descending (limit 20)
        with engine.connect() as conn:
            query = """
            SELECT id, title, description, type, unread, 
                   TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI:SS') as created_at
            FROM notifications
            ORDER BY id DESC
            LIMIT 15
            """
            result = conn.execute(text(query))
            notifications = []
            for row in result:
                notifications.append({
                    "id": row[0],
                    "title": row[1],
                    "description": row[2],
                    "type": row[3],
                    "unread": row[4],
                    "created_at": row[5]
                })
            return notifications
    except Exception as e:
        print(f"Error getting notifications: {e}")
        return []

def mark_all_as_read():
    try:
        with engine.connect() as conn:
            conn.execute(text("UPDATE notifications SET unread = FALSE"))
            conn.commit()
            return True
    except Exception as e:
        print(f"Error marking all read: {e}")
        return False

def mark_as_read(notif_id):
    try:
        with engine.connect() as conn:
            conn.execute(text("UPDATE notifications SET unread = FALSE WHERE id = :id"), {"id": notif_id})
            conn.commit()
            return True
    except Exception as e:
        print(f"Error marking single read: {e}")
        return False

def generate_live_notification():
    """
    Query a random order from the ledger to generate a highly realistic, live transaction notification.
    """
    try:
        with engine.connect() as conn:
            # Query a random recent transaction
            order_query = """
            SELECT orderid, customername, totalamount, state, category
            FROM amazon_orders
            OFFSET FLOOR(RANDOM() * (SELECT COUNT(*) FROM amazon_orders))
            LIMIT 1
            """
            order = conn.execute(text(order_query)).fetchone()
            
            if not order:
                return

            order_id, customer, amount, state, category = order
            
            # Select random alert scenario
            scenario = random.randint(1, 4)
            if scenario == 1:
                title = "High-Value Transaction"
                description = f"Order #{order_id} placed by {customer} for ${amount:,.2f} in {state}."
                notif_type = "report"
            elif scenario == 2:
                title = "Analytics Ingest Completed"
                description = f"Successfully processed ledger records for category '{category}'."
                notif_type = "database"
            elif scenario == 3:
                title = "Sales Volume Surge"
                description = f"Sales for brand '{category}' spike 12% in {state}."
                notif_type = "report"
            else:
                title = "Active User Session"
                description = f"Analyst {customer} logged in from region {state}."
                notif_type = "user"

            # Insert alert into database
            conn.execute(text("""
                INSERT INTO notifications (title, description, type, unread)
                VALUES (:title, :description, :type, TRUE)
            """), {"title": title, "description": description, "type": notif_type})
            conn.commit()
            print(f"[LIVE NOTIFICATION] Generated: {title} - {description}")
    except Exception as e:
        print(f"Error generating live alert: {e}")
