import * as XLSX from "xlsx-js-style";
import { saveAs } from "file-saver";

import {
  getDashboardKPIs,
  getRecentOrders,
  getAIInsights,
} from "../services/dashboardService";

import {
  getRevenueTrend,
  getRevenueByState,
  getPaymentDistribution,
} from "../services/revenueService";

import { getTopCategories, getTopProducts } from "../services/productService";

import {
  getOrderStatusAnalysis,
  getCountryAnalysis,
  getBrandAnalysis,
  getSellerAnalysis,
  getShippingAnalysis,
  getDiscountAnalysis,
  getTaxAnalysis,
} from "../services/salesPerformanceService";

import {
  getTopCustomers,
  getTopCustomerCities,
} from "../services/customerService";

// Helper function to build a styled Excel sheet with headers, merged title banner, zebra stripes, and number formatting
function createSheet(title, dataRows, headerRow, colWidths = []) {
  const aoa = [];
  
  // Row 0: Title Banner
  aoa.push([title]);
  // Row 1: Spacer
  aoa.push([]);
  // Row 2: Headers
  aoa.push(headerRow);
  // Row 3 onwards: Data rows
  dataRows.forEach((row) => aoa.push(row));
  
  const sheet = XLSX.utils.aoa_to_sheet(aoa);
  
  // Apply Title Banner Merge (merge cells in Row 0)
  const numCols = headerRow.length;
  sheet["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: numCols - 1 } }
  ];
  
  // Apply Styling to all cells
  const range = XLSX.utils.decode_range(sheet["!ref"]);
  
  for (let r = range.s.r; r <= range.e.r; r++) {
    for (let c = range.s.c; c <= range.e.c; c++) {
      const cellRef = XLSX.utils.encode_cell({ r, c });
      const cell = sheet[cellRef];
      if (!cell) continue;
      
      // Default cell font
      cell.s = {
        font: { name: "Segoe UI", size: 10, color: { rgb: "1E293B" } }
      };
      
      // Title Row Styling (Row 0)
      if (r === 0) {
        cell.s = {
          font: { name: "Segoe UI", size: 13, bold: true, color: { rgb: "FFFFFF" } },
          fill: { fgColor: { rgb: "0F172A" } }, // Deep Navy
          alignment: { horizontal: "center", vertical: "center" }
        };
      }
      // Header Row Styling (Row 2)
      else if (r === 2) {
        cell.s = {
          font: { name: "Segoe UI", size: 10, bold: true, color: { rgb: "FFFFFF" } },
          fill: { fgColor: { rgb: "1E40AF" } }, // Corporate Royal Blue
          alignment: { horizontal: "center", vertical: "center" },
          border: {
            bottom: { style: "medium", color: { rgb: "0F172A" } }
          }
        };
      }
      // Data Row Styling (Row 3+)
      else if (r >= 3) {
        // Zebra striping
        const bgColor = r % 2 === 0 ? "F8FAFC" : "FFFFFF";
        cell.s.fill = { fgColor: { rgb: bgColor } };
        cell.s.border = {
          bottom: { style: "thin", color: { rgb: "E2E8F0" } }
        };
        
        // Alignment & Formatting based on value types
        const val = cell.v;
        if (typeof val === "number") {
          const headerName = headerRow[c] || "";
          const isCurrency = /revenue|amount|spend|payment|shipping|discount|tax|avg/i.test(headerName);
          
          if (isCurrency) {
            cell.t = "n";
            cell.z = "$#,##0.00";
            cell.s.alignment = { horizontal: "right" };
          } else {
            cell.t = "n";
            cell.z = "#,##0";
            cell.s.alignment = { horizontal: "center" };
          }
        } else if (typeof val === "string") {
          const headerName = headerRow[c] || "";
          const isIdOrDate = /id|date|timestamp|status/i.test(headerName);
          if (isIdOrDate) {
            cell.s.alignment = { horizontal: "center" };
          } else {
            cell.s.alignment = { horizontal: "left" };
          }
        }
      }
    }
  }
  
  // Set heights
  sheet["!rows"] = [];
  sheet["!rows"][0] = { hpt: 35 }; // Title row height
  sheet["!rows"][1] = { hpt: 12 }; // Spacer row
  sheet["!rows"][2] = { hpt: 25 }; // Header row
  for (let r = 3; r <= range.e.r; r++) {
    sheet["!rows"][r] = { hpt: 20 }; // Data row heights
  }
  
  // Set column widths
  const cols = [];
  for (let c = 0; c < numCols; c++) {
    cols.push({ wch: colWidths[c] || 25 });
  }
  sheet["!cols"] = cols;
  
  return sheet;
}

export async function exportDashboardExcel(filters) {
  const workbook = XLSX.utils.book_new();

  // ===========================
  // Fetch Data (with robust fallbacks)
  // ===========================
  let kpis = { revenue: 0, orders: 0, customers: 0, average_payment: 0 };
  let revenueTrend = [];
  let revenueState = [];
  let payments = [];
  let countryData = [];
  let brandData = [];
  let sellerData = [];
  let orderStatusData = [];
  let shipping = { total_shipping: 0, avg_shipping: 0 };
  let discount = { total_discount: 0, avg_discount: 0 };
  let tax = { total_tax: 0, avg_tax: 0 };
  let topProducts = [];
  let topCustomers = [];
  let citiesData = [];
  let recentOrders = [];
  let insights = [];

  try { kpis = await getDashboardKPIs(filters); } catch (e) { console.error(e); }
  try { revenueTrend = await getRevenueTrend(filters); } catch (e) { console.error(e); }
  try { revenueState = await getRevenueByState(filters); } catch (e) { console.error(e); }
  try { payments = await getPaymentDistribution(filters); } catch (e) { console.error(e); }
  try { countryData = await getCountryAnalysis(filters); } catch (e) { console.error(e); }
  try { brandData = await getBrandAnalysis(filters); } catch (e) { console.error(e); }
  try { sellerData = await getSellerAnalysis(filters); } catch (e) { console.error(e); }
  try { orderStatusData = await getOrderStatusAnalysis(filters); } catch (e) { console.error(e); }
  try { shipping = await getShippingAnalysis(filters); } catch (e) { console.error(e); }
  try { discount = await getDiscountAnalysis(filters); } catch (e) { console.error(e); }
  try { tax = await getTaxAnalysis(filters); } catch (e) { console.error(e); }
  try { topProducts = await getTopProducts(filters); } catch (e) { console.error(e); }
  try { topCustomers = await getTopCustomers(filters); } catch (e) { console.error(e); }
  try { citiesData = await getTopCustomerCities(filters); } catch (e) { console.error(e); }
  try { recentOrders = await getRecentOrders(filters); } catch (e) { console.error(e); }
  try { insights = await getAIInsights(filters); } catch (e) { console.error(e); }

  // ===========================
  // Build Sheet 1: Overview KPIs
  // ===========================
  const kpiRows = [
    ["Total Sales Revenue", Number(kpis.revenue || 0), "PostgreSQL Database"],
    ["Total Volume of Orders", Number(kpis.orders || 0), "PostgreSQL Database"],
    ["Distinct Active Customers", Number(kpis.customers || 0), "PostgreSQL Database"],
    ["Average Basket Order Value", Number(kpis.average_payment || 0), "PostgreSQL Database"],
    ["Total Shipping Expenditures", Number(shipping.total_shipping || 0), "Logistics Pipeline"],
    ["Average Shipping Cost", Number(shipping.avg_shipping || 0), "Logistics Pipeline"],
    ["Total Customer Discounts", Number(discount.total_discount || 0), "Marketing Pipeline"],
    ["Total Tax Surcharge", Number(tax.total_tax || 0), "Treasury Pipeline"],
    ["Active Region Filter", filters?.state || "All Regions", "User Query Scope"],
    ["Active Catalog Filter", filters?.category || "All Categories", "User Query Scope"],
    ["Active Date Scope", filters?.dateRange || "All Time", "User Query Scope"],
  ];
  const kpiSheet = createSheet(
    "ENTERPRISE PERFORMANCE EXECUTIVE DASHBOARD",
    kpiRows,
    ["KPI Dimension", "Metric Value", "Source Pipeline"],
    [32, 22, 28]
  );
  XLSX.utils.book_append_sheet(workbook, kpiSheet, "KPI Summary");

  // ===========================
  // Build Sheet 2: Revenue Trend
  // ===========================
  const trendRows = revenueTrend.map((r) => [r.month, Number(r.revenue || 0)]);
  const trendSheet = createSheet(
    "CHRONOLOGICAL MONTH-ON-MONTH REVENUE RECONCILIATION",
    trendRows,
    ["Reporting Month", "Total Revenue"],
    [22, 22]
  );
  XLSX.utils.book_append_sheet(workbook, trendSheet, "Revenue Trend");

  // ===========================
  // Build Sheet 3: Geographic Markets
  // ===========================
  const geoRows = [];
  countryData.forEach((c) => {
    geoRows.push(["Country", c.Country, Number(c.order_count || 0), Number(c.customer_count || 0), Number(c.total_revenue || 0), Number(c.avg_order_value || 0)]);
  });
  if (revenueState && revenueState.length > 0) {
    revenueState.slice(0, 15).forEach((s) => {
      const stateName = s.customer_state || s.State || s.state || "N/A";
      geoRows.push(["State", stateName, Number(s.orders || s.order_count || 0), Number(s.customers || s.customer_count || 0), Number(s.revenue || s.total_revenue || 0), Number(s.avg_order_value || 0)]);
    });
  }
  const geoSheet = createSheet(
    "GEOGRAPHIC REVENUE & CUSTOMER DENSITY SUMMARY",
    geoRows,
    ["Region Type", "Location", "Orders Count", "Active Customers", "Total Revenue", "Avg Basket Value"],
    [18, 22, 18, 18, 22, 22]
  );
  XLSX.utils.book_append_sheet(workbook, geoSheet, "Geographic Markets");

  // ===========================
  // Build Sheet 4: Product Catalog
  // ===========================
  const catalogRows = topProducts.map((p) => [
    p.product_id || p.ProductID || "N/A",
    p.category || "N/A",
    p.brand || "N/A",
    Number(p.orders || 0),
    Number(p.revenue || 0)
  ]);
  const catalogSheet = createSheet(
    "PRODUCT CATALOG SHARES & TOP REVENUE GENERATORS",
    catalogRows,
    ["Product ID Serial", "Category Name", "Brand Owner", "Orders Count", "Total Revenue"],
    [25, 25, 20, 18, 22]
  );
  XLSX.utils.book_append_sheet(workbook, catalogSheet, "Product Catalog");

  // ===========================
  // Build Sheet 5: Brand & Seller Performance
  // ===========================
  const brandSellerRows = [];
  brandData.forEach((b) => {
    brandSellerRows.push(["Brand", b.Brand || "N/A", Number(b.order_count || 0), Number(b.product_count || 0), Number(b.total_revenue || 0), Number(b.avg_order_value || 0)]);
  });
  sellerData.forEach((s) => {
    brandSellerRows.push(["Merchant/Seller", s.SellerID || "N/A", Number(s.order_count || 0), Number(s.customer_count || 0), Number(s.total_revenue || 0), Number(s.avg_order_value || 0)]);
  });
  const brandSellerSheet = createSheet(
    "TOP BRANDS & MERCHANT SALES PERFORMANCE",
    brandSellerRows,
    ["Entity Type", "Identifier / Name", "Orders Processed", "Products/Customers", "Total Revenue", "Avg Basket Value"],
    [18, 30, 18, 20, 22, 22]
  );
  XLSX.utils.book_append_sheet(workbook, brandSellerSheet, "Brand & Seller Performance");

  // ===========================
  // Build Sheet 6: Order Status
  // ===========================
  const statusRows = orderStatusData.map((o) => [
    o.OrderStatus || o.order_status || "N/A",
    Number(o.order_count || 0),
    Number(o.total_revenue || 0),
    Number(o.avg_order_value || 0)
  ]);
  const statusSheet = createSheet(
    "ORDER PROCESSING STATUS DISTRIBUTION",
    statusRows,
    ["Order Current Status", "Orders Processed Count", "Total Revenue Share", "Average Order Value"],
    [22, 22, 22, 22]
  );
  XLSX.utils.book_append_sheet(workbook, statusSheet, "Order Status Channels");

  // ===========================
  // Build Sheet 7: Customer Analytics
  // ===========================
  const custRows = [];
  topCustomers.forEach((tc) => {
    custRows.push(["Top Customer", tc.customer_id || "N/A", Number(tc.order_count || 0), Number(tc.total_spend || 0)]);
  });
  citiesData.forEach((c) => {
    custRows.push(["Top City", c.customer_city || c.city || "N/A", Number(c.customer_count || c.customers || 0), Number(c.total_spend || c.revenue || 0)]);
  });
  const custSheet = createSheet(
    "HIGH-VALUE CUSTOMERS & TOP PURCHASING CITIES",
    custRows,
    ["Segment", "Identifier / Location", "Customers / Orders Count", "Total Revenue Contribution"],
    [18, 30, 22, 25]
  );
  XLSX.utils.book_append_sheet(workbook, custSheet, "Customer Analytics");

  // ===========================
  // Build Sheet 8: Recent Activity Log
  // ===========================
  const logsRows = recentOrders.map((ro) => [
    ro.order_id || "N/A",
    ro.order_purchase_timestamp ? new Date(ro.order_purchase_timestamp).toLocaleDateString() : "N/A",
    ro.order_status || "N/A",
    Number(ro.payment || 0)
  ]);
  const logsSheet = createSheet(
    "LATEST COMPLETED SALES INGESTION TRANSACTION LOGS",
    logsRows,
    ["Order Identification", "Transaction Date", "Current Status", "Payment Amount"],
    [25, 20, 18, 22]
  );
  XLSX.utils.book_append_sheet(workbook, logsSheet, "Transaction Logs");

  // ===========================
  // Build Sheet 9: AI Strategic Insights
  // ===========================
  const insightRows = insights.map((ins, i) => [i + 1, ins]);
  const insightSheet = createSheet(
    "AI-POWERED PORTFOLIO ADVISORY & STRATEGIC RECOMMENDATIONS",
    insightRows,
    ["Advisory No", "Financial Analysis & Strategic Remediation Action"],
    [15, 85]
  );
  XLSX.utils.book_append_sheet(workbook, insightSheet, "AI Strategic Advisory");

  // ===========================
  // Save Excel file
  // ===========================
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(file, "Enterprise_AI_Analytics_Report.xlsx");
}

