from sqlalchemy import text
from database.db import engine

from flask_bcrypt import (
    generate_password_hash,
    check_password_hash,
)


def get_profile(user_id):

    with engine.begin() as conn:

        user = conn.execute(
            text("""
               SELECT
                 u.user_id,
    u.first_name,
    u.last_name,
    u.email,
    u.phone_number,
    u.department,
    u.created_at,
    r.role_name
FROM users u
JOIN roles r
    ON u.role_id = r.role_id
WHERE u.user_id = :user_id
            """),
            {"user_id": user_id},
        ).mappings().first()

    return dict(user)


def update_profile(user_id, data):

    with engine.begin() as conn:

        conn.execute(
            text("""
                UPDATE users

                SET

                    first_name = :first_name,
                    last_name = :last_name,
                    phone_number = :phone_number,
                    department = :department

                WHERE user_id = :user_id
            """),
            {
                "user_id": user_id,
                "first_name": data["first_name"],
                "last_name": data["last_name"],
                "phone_number": data["phone_number"],
                "department": data["department"],
            },
        )

    return {
        "success": True,
        "message": "Profile updated successfully."
    }


def change_password(user_id, data):

    current_password = data["current_password"]
    new_password = data["new_password"]

    with engine.begin() as conn:

        user = conn.execute(
            text("""
                SELECT password_hash
                FROM users
                WHERE user_id = :user_id
            """),
            {
                "user_id": user_id
            },
        ).mappings().first()

        if not check_password_hash(
            user["password_hash"],
            current_password,
        ):
            return {
                "success": False,
                "message": "Current password is incorrect."
            }

        new_hash = generate_password_hash(
            new_password
        ).decode("utf-8")

        conn.execute(
            text("""
                UPDATE users

                SET

                    password_hash = :password

                WHERE user_id = :user_id
            """),
            {
                "password": new_hash,
                "user_id": user_id,
            },
        )

    return {
        "success": True,
        "message": "Password updated successfully."
    }