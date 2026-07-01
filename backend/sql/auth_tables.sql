-- ==========================================
-- ENTERPRISE AI ANALYTICS
-- AUTHENTICATION DATABASE
-- ==========================================

-- Drop existing tables (for development only)
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

-- ==========================================
-- ROLES TABLE
-- ==========================================

CREATE TABLE roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);

-- ==========================================
-- INSERT DEFAULT ROLES
-- ==========================================

INSERT INTO roles (role_name, description)
VALUES
('Super Admin', 'Complete control over the platform'),
('Admin', 'Manages users and business data'),
('Analyst', 'Performs analysis and manages business records'),
('Viewer', 'Read-only dashboard access');

-- ==========================================
-- USERS TABLE
-- ==========================================

CREATE TABLE users (

    user_id SERIAL PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(255) UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    role_id INT NOT NULL,

    status VARCHAR(30) DEFAULT 'Pending',

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    last_login TIMESTAMP,

    profile_image TEXT,

    phone_number VARCHAR(50),

    company_name VARCHAR(255),

    department VARCHAR(255),

    FOREIGN KEY (role_id)
        REFERENCES roles(role_id)

);