from sqlalchemy import text
from database.db import engine


# ==============================
# Get Pending Users
# ==============================

def get_pending_users():

    with engine.begin() as conn:

        users = conn.execute(
            text("""
                SELECT
                    user_id,
                    first_name,
                    last_name,
                    email,
                    phone_number,
                    status
                FROM users
                WHERE status = 'Pending'
                ORDER BY user_id DESC
            """)
        ).mappings().all()

    return [dict(user) for user in users]


# ==============================
# Approve User
# ==============================

def approve_user(user_id, role_id, department, company_name):

    with engine.begin() as conn:

        result = conn.execute(
            text("""
                UPDATE users
                SET
                    status = 'Approved',
                    role_id = :role_id,
                    department = :department,
                    company_name = :company_name
                WHERE user_id = :user_id
            """),
            {
                "user_id": user_id,
                "role_id": role_id,
                "department": department,
                "company_name": company_name,
            }
        )

    if result.rowcount == 0:
        return {
            "success": False,
            "message": "User not found."
        }

    return {
        "success": True,
        "message": "User approved successfully."
    }


# ==============================
# Get All Approved Users
# ==============================

def get_all_users():

    with engine.begin() as conn:

        users = conn.execute(
            text("""
                SELECT
                    u.user_id,
                    u.first_name,
                    u.last_name,
                    u.email,
                    r.role_name AS role,
                    u.department,
                    u.company_name,
                    u.phone_number,
                    u.status
                FROM users u
                JOIN roles r
                    ON u.role_id = r.role_id
                WHERE u.status = 'Approved'
                ORDER BY u.user_id
            """)
        ).mappings().all()

    return [dict(user) for user in users]