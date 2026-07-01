import RevenueKPIs from "../../components/revenue/RevenueKPIs";

import RevenueTrend from "../../components/charts/RevenueTrend";
import RevenueByState from "../../components/charts/RevenueByState";
import PaymentChart from "../../components/charts/PaymentChart";
import TopCategories from "../../components/charts/TopCategories";

import TopRevenueProducts from "../../components/revenue/TopRevenueProducts";
import RevenueTable from "../../components/revenue/RevenueTable";
import AIInsights from "../../components/dashboard/AIInsights";

import Panel from "../../components/ui/Panel";

export default function Revenue() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Revenue Analytics</h1>

        <p className="text-slate-400 mt-2">
          Monitor business revenue performance across all dimensions.
        </p>
      </div>

      {/* KPI */}
      <RevenueKPIs />

      {/* Revenue Trend */}
      <Panel title="Monthly Revenue Trend">
        <RevenueTrend />
      </Panel>

      {/* State + Category */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Revenue by State">
          <RevenueByState />
        </Panel>

        <Panel title="Revenue by Category">
          <TopCategories />
        </Panel>
      </div>

      {/* Payment */}
      <Panel title="Payment Distribution">
        <PaymentChart />
      </Panel>

      {/* Top Products */}
      <Panel title="Top Revenue Products">
        <TopRevenueProducts />
      </Panel>

      {/* Revenue Table */}
      <Panel title="Revenue Transactions">
        <RevenueTable />
      </Panel>

      {/* AI */}
      <Panel title="Revenue Insights">
        <AIInsights />
      </Panel>

      
    </div>
  );
}
