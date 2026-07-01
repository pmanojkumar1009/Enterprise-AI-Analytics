from sqlalchemy import text
from flask_bcrypt import (
    generate_password_hash,
    check_password_hash,
)
from flask_jwt_extended import create_access_token

from database.db import engine
from auth.validators import validate_registration


def register_user(data):

    valid, message = validate_registration(data)

    if not valid:
        return {
            "success": False,
            "message": message,
        }

    with engine.begin() as conn:

        existing = conn.execute(
            text("""
                SELECT user_id
                FROM users
                WHERE email = :email
            """),
            {
                "email": data["email"]
            },
        ).fetchone()

        if existing:
            return {
                "success": False,
                "message": "An account with this email already exists.",
            }

        password_hash = generate_password_hash(
            data["password"]
        ).decode("utf-8")

        # Bootstrap: First user is automatically Approved as Super Admin (role_id = 1)
        user_count = conn.execute(
            text("SELECT COUNT(*) FROM users")
        ).scalar()

        role_id = 4  # Default: Viewer
        status = "Pending"  # Awaiting administrator approval by default

        if user_count == 0:
            role_id = 1  # Super Admin
            status = "Approved"

        conn.execute(
            text("""
                INSERT INTO users
                (
                    first_name,
                    last_name,
                    email,
                    password_hash,
                    role_id,
                    status,
                    company_name,
                    department,
                    phone_number
                )

                VALUES
                (
                    :first_name,
                    :last_name,
                    :email,
                    :password_hash,
                    :role_id,
                    :status,
                    NULL,
                    NULL,
                    :phone_number
                )
            """),
            {
                "first_name": data["first_name"],
                "last_name": data["last_name"],
                "email": data["email"],
                "password_hash": password_hash,
                "role_id": role_id,
                "status": status,
                "phone_number": data["phone_number"],
            },
        )

    if user_count == 0:
        return {
            "success": True,
            "message": (
                "Registration submitted successfully. "
                "As the first user, your account has been automatically approved as Super Admin."
            ),
        }

    return {
        "success": True,
        "message": (
            "Registration submitted successfully. "
            "Your account is awaiting administrator approval. You can log in once approved."
        ),
    }




def login_user(data):

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {
            "success": False,
            "message": "Email and password are required.",
        }

    with engine.begin() as conn:

        user = conn.execute(
            text("""
                 SELECT
                 u.user_id,
                 u.first_name,
                 u.last_name,
                 u.email,
                 u.password_hash,
                 r.role_name,
                 u.status
                 FROM users u
                 JOIN roles r
                 ON u.role_id = r.role_id
                 WHERE u.email = :email
                 """),
            {
                "email": email
            },
        ).mappings().first()

    if not user:
        return {
            "success": False,
            "message": "Invalid email or password.",
        }

    if user["status"] != "Approved":
        return {
            "success": False,
            "message": "Your account is awaiting administrator approval.",
        }

    if not check_password_hash(
        user["password_hash"],
        password,
    ):
        return {
            "success": False,
            "message": "Invalid email or password.",
        }

    access_token = create_access_token(
        identity=str(user["user_id"])
    )

    return {
        "success": True,
        "message": "Login successful.",
        "token": access_token,
        "user": {
            "id": user["user_id"],
            "first_name": user["first_name"],
            "last_name": user["last_name"],
            "email": user["email"],
            "role": user["role_name"],
        },
    }