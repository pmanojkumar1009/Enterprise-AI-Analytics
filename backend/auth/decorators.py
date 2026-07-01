from functools import wraps
from flask import jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database.db import engine
from sqlalchemy import text

def role_required(allowed_roles):
    """
    Decorator to restrict access to specific roles.
    Integrates with flask_jwt_extended and queries the database for active roles.
    """
    def decorator(fn):
        @wraps(fn)
        @jwt_required()
        def wrapper(*args, **kwargs):
            try:
                user_id = get_jwt_identity()
                with engine.begin() as conn:
                    user = conn.execute(
                        text("""
                            SELECT r.role_name 
                            FROM users u 
                            JOIN roles r ON u.role_id = r.role_id 
                            WHERE u.user_id = :user_id AND u.status = 'Approved'
                        """),
                        {"user_id": int(user_id)}
                    ).mappings().first()
                
                if not user or user["role_name"] not in allowed_roles:
                    return jsonify({"success": False, "message": "Access restricted. Insufficient permissions."}), 403
            except Exception as e:
                print(f"Auth check failed: {e}")
                return jsonify({"success": False, "message": "Authentication failed."}), 401
            
            return fn(*args, **kwargs)
        return wrapper
    return decorator
