# Enterprise AI Analytics Platform (Amazon Sales Dataset)

This repository contains a full-stack SaaS business intelligence application designed to analyze large-scale sales datasets. It uses a **React (Vite) frontend** and a **Flask (Python) backend** powered by a **PostgreSQL database warehouse** to manage 100,000+ transaction records.

The core highlight of this project is its **NL-to-SQL AI Assistant** which translates plain English business questions into database-compliant SQL queries using the Google Gemini API. It also features a built-in canvas-based PDF engine to export multi-page executive summaries, Excel table exporters, and an enterprise Role-Based Access Control (RBAC) security layer.

---

## Why I Built This

Handling raw transaction tables with hundreds of thousands of entries in multi-channel sales environments is a bottleneck for non-technical managers. Writing SQL queries takes time, and relying on pre-built charts limits flexibility. 

I built this platform to show how we can combine relational database performance with modern generative AI APIs. By connecting the database schema directly to Google's GenAI model, non-technical executives can query their database in real-time. To make it a realistic enterprise project, I implemented custom session handling, dynamic data filters, and strict role permissions.

---

## Technical Stack

* **Frontend**: React 18, Vite, TailwindCSS (for clean styling), Recharts (for interactive vector graphs), Axios (configured with intercepts for JWT), `html2canvas` & `jspdf` (for PDF brief layouts).
* **Backend**: Flask 3.1, SQLAlchemy (database engine), Flask-JWT-Extended (auth tokens), Flask-Bcrypt (password security), Google GenAI SDK.
* **Database**: PostgreSQL (configured on port 5432, handling the `amazon_orders` ledger and authentication tables).

---

## System Architecture

Below is the execution flow of the platform:

```
[React Client SPA]  ───(JWT Auth Headers)───►  [Flask API Gateway]
        ▲                                             │
        │                                  (before_request Interceptor)
        │                                             │
 (Renders Charts/PDF)                                 ▼
        │                                  [Role Check & Auth Verify]
        │                                             │
        │                                       (Allowed Role?)
        │                                      /               \
        │                                    YES                NO
        │                                    /                    \
  [JSON Response] ◄─── [SQL Results] ◄─── [DB Query]          [403 Forbidden]
                             ▲
                             │
                      (SQL Statement)
                             │
                  [Gemini SQL Prompt Generator]
                  (Local Regex Fallback if 429)
                             ▲
                             │
                     (Business Question)
                             │
                      [NL-to-SQL Engine]
```

### Authentication & Expiry Handling
* User sessions are protected with **JSON Web Tokens (JWT)**.
* **Auto-Session Termination**: An Axios response interceptor in [`frontend/src/services/api.js`](file:///d:/DATA%2520ANALYST%2520PROJECT/Enterprise-AI-Analytics/frontend/src/services/api.js) automatically catches `401 Unauthorized` responses. If a token signature expires, the client clears `localStorage` credentials and redirects the user to the `/login` page, preventing infinite API request loops.
* **Frontend Routing Guards**: Checked routes are wrapped in `RoleProtectedRoute`. Manually inputting restricted URLs redirects the user to an access-restricted view.

---

## Database Schema (`enterprise_ai_amazon`)

The main table contains transactional entries from the Amazon Global Orders dataset:

```sql
CREATE TABLE amazon_orders (
    orderid VARCHAR(100) PRIMARY KEY,
    orderdate DATE NOT NULL,
    customerid VARCHAR(50) NOT NULL,
    customername VARCHAR(255) NOT NULL,
    productid VARCHAR(50) NOT NULL,
    productname VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    brand VARCHAR(100),
    quantity INTEGER NOT NULL,
    unitprice NUMERIC(10, 2) NOT NULL,
    discount NUMERIC(5, 2) DEFAULT 0.00,
    tax NUMERIC(10, 2) DEFAULT 0.00,
    shippingcost NUMERIC(10, 2) DEFAULT 0.00,
    totalamount NUMERIC(10, 2) NOT NULL,
    paymentmethod VARCHAR(50),
    orderstatus VARCHAR(50),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    sellerid VARCHAR(50)
);
```

The authentication system relies on two tables populated automatically on startup:
* `roles`: Stores role identifiers (`Super Admin`, `Admin`, `Analyst`, `Viewer`).
* `users`: Stores user emails, hashed passwords, verification flags, and approval statuses.

---

## Role-Based Access Control Matrix

The platform filters UI views and API endpoints depending on the authenticated user's role:

| UI View / API Endpoint | Viewer | Analyst | Admin / Super Admin |
| :--- | :---: | :---: | :---: |
| Dashboard, Revenue, Products, Customers views | ✓ | ✓ | ✓ |
| Executive Report Layout Panel (View-Only) | ✓ | ✓ | ✓ |
| PDF Report Generation & Excel Exporter | ✗ | ✓ | ✓ |
| AI Assistant Conversational Interface (`/api/ai-assistant/ask`) | ✗ | ✓ | ✓ |
| System Settings modification (`/api/settings/save`) | ✗ | ✗ | ✓ |
| User Approvals & Deletions (`/api/admin/*`) | ✗ | ✗ | ✓ |

* **Viewer**: Read-only layout. Hides AI chat options, export buttons, and system settings.
* **Analyst**: Accesses dashboards, reports, and AI query bubbles. Restricted from changing system settings or managing user accounts.
* **Admin**: Complete platform access.

---

## Inside the AI Business Copilot

The AI Assistant endpoint ([`backend/routes/ai_assistant.py`](file:///d:/DATA%2520ANALYST%2520PROJECT/Enterprise-AI-Analytics/backend/routes/ai_assistant.py)) takes user questions, generates read-only SQL, runs it against the database, and returns the tabular result.

### 1. Filter-Aware Prompt Engineering
To ensure AI queries are consistent with what the user is seeing on screen, the backend inserts the **active dashboard filters** (State, Category, Date Range) directly into the SQL query prompt, scoping the generated query variables to the active layout selection.

### 2. SQL Safety Checks
To prevent SQL injection or destructive operations, the backend sanitizes the prompt and scans generated queries for writing actions:
```python
forbidden_keywords = ["insert", "update", "delete", "drop", "truncate", "alter", "create"]
if any(kw in query.lower() for kw in forbidden_keywords):
    return jsonify({"success": False, "message": "Unauthorized query structure."}), 403
```

### 3. Graceful Regex Fallback (Offline Mode)
When Gemini API rate limits are hit (`429 RESOURCE_EXHAUSTED`), the backend triggers a fallback matching parser. This scans the user's question for country, state, or payment keywords using local regex queries:
* *Example*: If the user asks *"who is the second largest country in sales?"*, the local engine parses the query, calculates country totals from the database, and identifies **India** as the second largest ($13.88M) with an offline notice.

---

## Executive Report Architecture (PDF & Excel Exports)

The **Reports** module generates a detailed **5-page PDF document** by compiling live components rather than template placeholders:

* **Page 1 (Cover Page)**: Features project specifications, active database configurations, and generation dates.
* **Page 2 (KPIs & Category share)**: Executive McKinsey summary, 4 database KPI cards, and the **Category Share by Order Volume** (`TopCategories`) bar chart.
* **Page 3 (Revenue & Regional Analysis)**: Displays the stacked **Revenue Trend** line chart and the interactive **Revenue by U.S. State Density** geographical map.
* **Page 4 (Customers & Payment Methods)**: Displays customer state cohorts, payment channel distributions, and the **Top Customer Spending Ledger** table.
* **Page 5 (Operations Ledger & AI Advisory)**: Displays the **Latest Transactions Log** and the **AI Generated Financial Insights** card.

### Dynamic Canvas Exporting
The PDF export script uses `html2canvas` to render the DOM canvas pages at high DPI resolution and compiles them into a clean A4 layout page scroll height via `jspdf`. This preserves typography and prevents charts from breaking across page gaps.

---

## API Reference (The Core Endpoints)

### Auth Blueprint (`/api/auth`)
* `POST /api/auth/register`: Creates a pending account.
* `POST /api/auth/login`: Verifies password and returns a JWT.
* `POST /api/auth/forgot-password`: Password reset trigger.

### Data Aggregators (`/api/dashboard`, `/api/revenue`, `/api/product`, `/api/customers`)
* `GET /api/dashboard/kpis`: Retrieves the core 4 KPI totals.
* `GET /api/dashboard/recent-orders`: Returns the latest transaction log.
* `GET /api/revenue/trend`: Timelines of revenue over time.
* `GET /api/revenue/state`: Revenue totals grouped by US State.
* `GET /api/customers/top-customers`: Top customer spending ranking.
* `GET /api/product/categories`: Category order volume shares.

### AI Assistant (`/api/ai-assistant`)
* `POST /api/ai-assistant/ask`: Executes a natural language query and returns the results.

### Admin Options (`/api/admin`, `/api/settings`)
* `GET /api/admin/users`: Lists registered users.
* `POST /api/admin/approve-user/<id>`: Approves pending accounts.
* `POST /api/settings/save`: Updates configurations.

---

## Installation & Setup

### Database Configurations
1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE enterprise_ai_amazon;
   ```
2. Import your transactions CSV/SQL dump into the `amazon_orders` table.

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   pip install google-genai
   ```
4. Create a `.env` file in the `backend/` directory:
   ```env
   SECRET_KEY=your_jwt_secret_key
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/enterprise_ai_amazon
   GEMINI_API_KEY=your_gemini_api_key
   ```
5. Run the API service:
   ```bash
   python app.py
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install node dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## Demo Accounts

The database includes three pre-configured demo accounts for testing and exploration:

| Profile Role | Email Address | Password | Permissions Scope |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@enterpriseai.com` | `admin123` | Full dashboard, user management, and configuration settings. |
| **Business Analyst** | `analyst@enterpriseai.com` | `analyst123` | Complete metrics dashboards, reports, and AI assistant. |
| **Executive Viewer** | `viewer@enterpriseai.com` | `viewer123` | View-only dashboard and reports console (exports disabled). |

---

## License

Distributed under the MIT License. See `LICENSE` for details.
