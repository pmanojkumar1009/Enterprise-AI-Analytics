from sqlalchemy import text
from database.db import engine


# ==========================
# Get Settings
# ==========================

def get_settings():

    with engine.begin() as conn:

        settings = conn.execute(
            text("""
                SELECT *
                FROM settings
                LIMIT 1
            """)
        ).mappings().first()

    if settings is None:
        return {}

    return dict(settings)


# ==========================
# Update Settings
# ==========================

def update_settings(data):

    with engine.begin() as conn:

        conn.execute(
            text("""
                UPDATE settings

                SET
                    company_name = :company_name,
                    company_email = :company_email,
                    company_phone = :company_phone,
                    company_website = :company_website,

                    timezone = :timezone,
                    currency = :currency,
                    language = :language,

                    theme = :theme,

                    email_notifications = :email_notifications,

                    maintenance_mode = :maintenance_mode,

                    session_timeout = :session_timeout,
                    
                    gemini_api_key = :gemini_api_key,

                    updated_at = CURRENT_TIMESTAMP
            """),
            data,
        )

    return {
        "success": True,
        "message": "Settings updated successfully."
    }