from flask import Flask, request, jsonify
from flask_cors import CORS
from routes.admin import admin_bp
from routes.settings import settings_bp
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, verify_jwt_in_request, get_jwt_identity
from routes.profile import profile_bp
from routes.customer import customer_bp
from database.db import engine
from sqlalchemy import text

from config import Config

from routes.dashboard import dashboard_bp
from routes.revenue import revenue_bp
from routes.product import product_bp
from routes.sales_performance import sales_performance_bp
from routes.ai_assistant import ai_assistant_bp
from routes.search import search_bp
from routes.notifications import notifications_bp

from auth.auth_routes import auth_bp

app = Flask(__name__)

app.url_map.strict_slashes = False

CORS(app)

app.config.from_object(Config)

bcrypt = Bcrypt(app)
jwt = JWTManager(app)


@app.before_request
def check_route_permissions():
    """
    Global interceptor enforcing role-based API access control.
    """
    if request.method == "OPTIONS":
        return

    # Only protect API routes
    if not request.path.startswith("/api/"):
        return

    # Public authentication routes bypass verification
    public_endpoints = [
        "/api/auth/login",
        "/api/auth/register",
        "/api/auth/forgot-password"
    ]
    if any(request.path.startswith(pe) for pe in public_endpoints):
        return

    try:
        # Enforce valid token presence
        verify_jwt_in_request()
        user_id = get_jwt_identity()

        # Retrieve verified role from database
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

        if not user:
            return jsonify({"success": False, "message": "Unauthorized user status."}), 401

        role = user["role_name"]

        # 1. Admin/Super Admin only routes: /api/admin and settings updates (non-GET)
        if request.path.startswith("/api/admin") or (request.path.startswith("/api/settings") and request.method != "GET"):
            if role not in ["Admin", "Super Admin"]:
                return jsonify({"success": False, "message": "Access restricted. Administrator privileges required."}), 403

        # 2. Analyst/Admin only routes: Ask AI assistant endpoint
        if request.path.startswith("/api/ai-assistant/ask"):
            if role not in ["Analyst", "Admin", "Super Admin"]:
                return jsonify({"success": False, "message": "Access restricted. Analyst or Administrator privileges required."}), 403

    except Exception as e:
        print(f"Global auth interceptor warning: {e}")
        return jsonify({"success": False, "message": "Authentication failed or token invalid."}), 401

app.register_blueprint(
    dashboard_bp,
    url_prefix="/api/dashboard"
)

app.register_blueprint(
    revenue_bp,
    url_prefix="/api/revenue"
)

app.register_blueprint(
    product_bp,
    url_prefix="/api/product"
)

app.register_blueprint(
    auth_bp,
    url_prefix="/api/auth"
)

app.register_blueprint(
    admin_bp,
    url_prefix="/api/admin"
)

app.register_blueprint(
    settings_bp,
    url_prefix="/api/settings"
)

app.register_blueprint(
    profile_bp,
    url_prefix="/api/profile"
)

app.register_blueprint(
    customer_bp,
    url_prefix="/api/customers",
)

app.register_blueprint(
    sales_performance_bp,
    url_prefix="/api/sales-performance",
)

app.register_blueprint(
    ai_assistant_bp,
    url_prefix="/api/ai-assistant",
)

app.register_blueprint(
    search_bp,
    url_prefix="/api/search",
)

app.register_blueprint(
    notifications_bp,
    url_prefix="/api/notifications",
)



if __name__ == "__main__":
    app.run(debug=True)