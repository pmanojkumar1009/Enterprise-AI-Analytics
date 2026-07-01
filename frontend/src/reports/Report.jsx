import { useEffect, useState } from "react";
import { useFilters } from "../context/FilterContext";
import { getDashboardKPIs } from "../services/dashboardService";
import ReportHeader from "./components/ReportHeader";
import ReportKPIs from "./components/ReportKPIs";
import ExecutiveSummary from "./components/ExecutiveSummary";

import RevenueTrend from "../components/charts/RevenueTrend";
import RevenueByState from "../components/charts/RevenueByState";
import PaymentChart from "../components/charts/PaymentChart";
import TopCategories from "../components/charts/TopCategories";
import RecentOrders from "../components/dashboard/RecentOrders";
import AIInsights from "../components/dashboard/AIInsights";

import CustomerStateChart from "../components/customers/CustomerStateChart";
import TopCustomers from "../components/customers/TopCustomers";

import { ShieldCheck, AlertTriangle, RefreshCw } from "lucide-react";

export default function Report() {
  const { state, category, dateRange } = useFilters();
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getDashboardKPIs({ state, category, dateRange });
        setKpis(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [state, category, dateRange]);

  if (loading) {
    return (
      <div className="w-[1200px] h-[1697px] bg-[#F8FAFC] flex flex-col items-center justify-center p-16 border border-[#E2E8F0]">
        <div className="flex flex-col items-center gap-4 text-[#2563EB]">
          <RefreshCw className="animate-spin" size={48} />
          <p className="text-base font-bold uppercase tracking-wider">Compiling Executive Report Ledger...</p>
        </div>
      </div>
    );
  }

  // Handle Empty State Rule
  if (kpis && kpis.revenue === 0) {
    return (
      <div className="w-[1200px] h-[1697px] bg-[#F8FAFC] flex flex-col items-center justify-center p-16 border border-[#E2E8F0]">
        <div className="flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-2xl p-12 bg-white text-center shadow-sm max-w-lg">
          <div className="w-16 h-16 bg-amber-50 text-amber-500 border border-amber-200 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            No records matched the selected filters.
          </h3>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            We couldn't retrieve transactional data matching your current filters. Please adjust your criteria to load executive analytics.
          </p>
          <div className="text-left w-full space-y-4 border-t border-slate-100 pt-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Suggested actions:</p>
            <div className="flex gap-3 text-xs text-slate-700">
              <span className="p-1 bg-slate-100 rounded text-slate-500 font-bold font-mono">1</span>
              <p><strong>Expand date range:</strong> Change filter from "This Month" to "All Time" to capture historic orders.</p>
            </div>
            <div className="flex gap-3 text-xs text-slate-700">
              <span className="p-1 bg-slate-100 rounded text-slate-500 font-bold font-mono">2</span>
              <p><strong>Remove state filter:</strong> Select "All States" to aggregate global geographical data.</p>
            </div>
            <div className="flex gap-3 text-xs text-slate-700">
              <span className="p-1 bg-slate-100 rounded text-slate-500 font-bold font-mono">3</span>
              <p><strong>Choose another category:</strong> Select "All Categories" to view combined inventory distributions.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="report-content"
      className="flex flex-col w-[1200px] bg-slate-100 gap-4"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ======================================================== */}
      {/* PAGE 1: COVER PAGE                                       */}
      {/* ======================================================== */}
      <div className="report-page w-[1200px] h-[1697px] flex flex-col bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] relative shrink-0 shadow-sm box-sizing p-16 justify-between">
        <div className="absolute left-0 top-0 bottom-0 w-3 bg-[#2563EB]" />

        <div className="flex justify-between items-center mt-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#2563EB] rounded-xl flex items-center justify-center font-extrabold text-white text-xl shadow-md">
              Æ
            </div>
            <span className="text-sm font-bold tracking-wider text-[#64748B] font-mono">ENTERPRISE AI</span>
          </div>
          <div className="flex items-center gap-2 border border-[#DC2626]/20 bg-[#DC2626]/5 px-3 py-1 rounded-full text-[#DC2626] text-xs font-bold font-mono">
            <ShieldCheck size={14} />
            CONFIDENTIAL
          </div>
        </div>

        <div className="my-auto space-y-6 max-w-3xl">
          <h1 className="text-[48px] font-extrabold tracking-tight leading-tight text-[#0F172A]">
            Executive Business Report
          </h1>
          <p className="text-xl text-[#64748B] font-medium leading-relaxed">
            Corporate overview of sales transactions, payment channel preferences, and regional performance trends across U.S. markets.
          </p>
          <div className="h-1.5 w-28 bg-[#2563EB] rounded-full mt-8" />
        </div>

        <div className="border-t border-[#E2E8F0] pt-12 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Prepared For</p>
              <p className="text-sm font-bold text-[#0F172A] mt-1">Executive Leadership</p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Generated Date</p>
              <p className="text-sm font-bold text-[#0F172A] mt-1">
                {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">DataSource</p>
              <p className="text-sm font-bold text-[#0F172A] mt-1">Amazon Orders Stream</p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Environment</p>
              <p className="text-sm font-bold text-[#0F172A] mt-1">Production (Live)</p>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PAGE 2: EXEC OVERVIEW & KPIs & PRODUCT CATEGORIES         */}
      {/* ======================================================== */}
      <div className="report-page w-[1200px] h-[1697px] p-16 flex flex-col justify-between bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] relative shrink-0 shadow-sm box-sizing">
        <div className="space-y-12">
          <ReportHeader />
          <ExecutiveSummary />
          
          <section className="space-y-4">
            <h2 className="text-[32px] font-bold text-[#0F172A] tracking-tight border-b border-[#E2E8F0] pb-2">
              1. Key Performance Indicators
            </h2>
            <ReportKPIs kpis={kpis} />
          </section>

          <div className="h-6" />

          <section className="space-y-4">
            <h2 className="text-[32px] font-bold text-[#0F172A] tracking-tight border-b border-[#E2E8F0] pb-2">
              2. Product Category Distribution
            </h2>
            <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-3">
                Category Share by Order Volume
              </h3>
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]">
                <TopCategories />
              </div>
            </div>
          </section>
        </div>

        <div className="flex justify-between items-center text-[#64748B] text-xs border-t border-[#E2E8F0] pt-6 font-medium">
          <span>Enterprise AI Analytics | Confidential</span>
          <span className="font-mono">Page 2 of 5</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PAGE 3: REVENUE & REGIONAL ANALYSIS                      */}
      {/* ======================================================== */}
      <div className="report-page w-[1200px] h-[1697px] p-16 flex flex-col justify-between bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] relative shrink-0 shadow-sm box-sizing">
        <div className="space-y-8">
          <ReportHeader />
          
          <h2 className="text-[32px] font-bold text-[#0F172A] tracking-tight border-b border-[#E2E8F0] pb-2">
            3. Revenue & Regional Trends
          </h2>
          
          <div className="flex flex-col gap-8">
            <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
                Revenue Trend & 6-Month Timeline
              </h3>
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]">
                <RevenueTrend height={450} />
              </div>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
                Revenue by U.S. State Density
              </h3>
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]">
                <RevenueByState height={450} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-[#64748B] text-xs border-t border-[#E2E8F0] pt-6 font-medium">
          <span>Enterprise AI Analytics | Confidential</span>
          <span className="font-mono">Page 3 of 5</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PAGE 4: CUSTOMERS & COHORTS                              */}
      {/* ======================================================== */}
      <div className="report-page w-[1200px] h-[1697px] p-16 flex flex-col justify-between bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] relative shrink-0 shadow-sm box-sizing">
        <div className="space-y-12">
          <ReportHeader />
          
          <h2 className="text-[32px] font-bold text-[#0F172A] tracking-tight border-b border-[#E2E8F0] pb-2">
            4. Customer Performance & Cohorts
          </h2>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
                Geographic Customer Cohorts
              </h3>
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0]">
                <CustomerStateChart />
              </div>
            </div>

            <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
                Payment Channel Distribution
              </h3>
              <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0] h-[300px] w-full block">
                <PaymentChart theme="light" />
              </div>
            </div>
          </div>

          <div className="h-6" />

          <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
            <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
              Top Customer Spending Ledger
            </h3>
            <div className="bg-[#F8FAFC] rounded-xl p-2 border border-[#E2E8F0] overflow-hidden text-xs h-[280px]">
              <TopCustomers theme="light" />
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-[#64748B] text-xs border-t border-[#E2E8F0] pt-6 font-medium">
          <span>Enterprise AI Analytics | Confidential</span>
          <span className="font-mono">Page 4 of 5</span>
        </div>
      </div>

      {/* ======================================================== */}
      {/* PAGE 5: TRANSACTION OPERATIONS LEDGER                    */}
      {/* ======================================================== */}
      <div className="report-page w-[1200px] h-[1697px] p-16 flex flex-col justify-between bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] relative shrink-0 shadow-sm box-sizing">
        <div className="space-y-12">
          <ReportHeader />
          
          <h2 className="text-[32px] font-bold text-[#0F172A] tracking-tight border-b border-[#E2E8F0] pb-2">
            5. Operations Ledger & AI Advisory
          </h2>

          <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
            <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
              Latest Transactions Log
            </h3>
            <div className="bg-[#F8FAFC] rounded-xl p-2 border border-[#E2E8F0] overflow-hidden text-xs h-[280px]">
              <RecentOrders theme="light" />
            </div>
          </div>

          <div className="h-8" />

          <div className="border border-[#E2E8F0] rounded-xl p-6 bg-white shadow-sm">
            <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-4">
              AI Generated Financial Insights
            </h3>
            <div className="bg-[#F8FAFC] rounded-xl p-6 border border-[#E2E8F0] min-h-[300px]">
              <AIInsights theme="light" />
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-[#64748B] text-xs border-t border-[#E2E8F0] pt-6 font-medium">
          <span>Enterprise AI Analytics | Confidential</span>
          <span className="font-mono">Page 5 of 5</span>
        </div>
      </div>
    </div>
  );
}
