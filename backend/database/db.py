import os
from sqlalchemy import create_engine, text
from urllib.parse import quote_plus

DB_USER = "postgres"
DB_PASSWORD = quote_plus("Manojkumar@2004")
DB_HOST = "localhost"
DB_PORT = "5432"
DB_NAME = "enterprise_ai_amazon"

DATABASE_URL = (
    f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)

engine = create_engine(DATABASE_URL)

try:
    with engine.connect() as conn:
        conn.execute(text("SELECT 1"))
        print("[OK] PostgreSQL Connected Successfully!")
        
        # Self-healing: Check if users table exists, if not run auth_tables.sql
        table_check = conn.execute(text(
            "SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'users');"
        )).scalar()
        
        if not table_check:
            print("[WARN] Users table not found. Initializing authentication schema...")
            sql_path = os.path.join(os.path.dirname(__file__), "..", "sql", "auth_tables.sql")
            if os.path.exists(sql_path):
                with open(sql_path, "r", encoding="utf-8") as f:
                    sql_content = f.read()
                
                # Execute full SQL script containing multiple statements
                conn.execute(text(sql_content))
                conn.commit()
                print("[OK] Authentication schema initialized successfully!")

            else:
                print(f"[ERROR] Could not find initialization script at {sql_path}")
        
        # Self-healing: Check and seed default demo accounts
        has_admin = conn.execute(text(
            "SELECT EXISTS (SELECT 1 FROM users WHERE email = 'admin@enterpriseai.com');"
        )).scalar()
        
        if not has_admin:
            print("[WARN] Demo accounts not found. Seeding default demo accounts...")
            from flask_bcrypt import generate_password_hash
            admin_hash = generate_password_hash("admin123").decode("utf-8")
            analyst_hash = generate_password_hash("analyst123").decode("utf-8")
            viewer_hash = generate_password_hash("viewer123").decode("utf-8")
            
            conn.execute(text("""
                INSERT INTO users 
                (first_name, last_name, email, password_hash, role_id, status, is_active) 
                VALUES
                ('System', 'Admin', 'admin@enterpriseai.com', :admin_hash, 2, 'Approved', TRUE),
                ('Business', 'Analyst', 'analyst@enterpriseai.com', :analyst_hash, 3, 'Approved', TRUE),
                ('Executive', 'Viewer', 'viewer@enterpriseai.com', :viewer_hash, 4, 'Approved', TRUE);
            """), {
                "admin_hash": admin_hash,
                "analyst_hash": analyst_hash,
                "viewer_hash": viewer_hash
            })
            conn.commit()
            print("[OK] Demo accounts seeded successfully!")
        
        # Self-healing notifications table
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS notifications (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                type VARCHAR(50) NOT NULL,
                unread BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """))
        conn.commit()

        # Seed initial entries if empty
        count = conn.execute(text("SELECT COUNT(*) FROM notifications")).scalar()
        if count == 0:
            conn.execute(text("""
                INSERT INTO notifications (title, description, type, unread) VALUES
                ('New Analyst Approved', 'Sita P''s account has been successfully approved.', 'user', TRUE),
                ('Executive Report Compiled', 'Amazon orders monthly business summary PDF is ready for export.', 'report', TRUE),
                ('System Database Backup', 'Ledger backup completed on PostgreSQL database engine.', 'database', FALSE);
            """))
            conn.commit()
            print("[OK] Default notifications seeded successfully!")

        # Self-healing settings table
        conn.execute(text("""
            CREATE TABLE IF NOT EXISTS settings (
                id SERIAL PRIMARY KEY,
                company_name VARCHAR(255),
                company_email VARCHAR(255),
                company_phone VARCHAR(50),
                company_website VARCHAR(255),
                timezone VARCHAR(50),
                currency VARCHAR(10),
                language VARCHAR(10),
                theme VARCHAR(10),
                email_notifications BOOLEAN DEFAULT TRUE,
                maintenance_mode BOOLEAN DEFAULT FALSE,
                session_timeout INT DEFAULT 60,
                gemini_api_key TEXT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """))
        conn.commit()

        # Seed default settings if empty
        settings_count = conn.execute(text("SELECT COUNT(*) FROM settings")).scalar()
        if settings_count == 0:
            conn.execute(text("""
                INSERT INTO settings (
                    company_name, company_email, company_phone, company_website,
                    timezone, currency, language, theme, email_notifications,
                    maintenance_mode, session_timeout, gemini_api_key
                ) VALUES (
                    'Enterprise AI Analytics', 'support@enterprise-ai.com', '+1 (555) 0199', 'https://enterprise-ai.com',
                    'Asia/Kolkata', 'INR', 'English', 'dark', TRUE, FALSE, 30, ''
                );
            """))
            conn.conn.commit() if hasattr(conn, 'conn') else conn.commit()
            print("[OK] Default settings seeded successfully!")

except Exception as e:
    print(f"[ERROR] Database error: {e}")


