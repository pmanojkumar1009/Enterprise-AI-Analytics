import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import RevenueTrend from "../../components/charts/RevenueTrend";
import RevenueByState from "../../components/charts/RevenueByState";
import PaymentChart from "../../components/charts/PaymentChart";
import AIInsights from "../../components/dashboard/AIInsights";
import TopCategories from "../../components/charts/TopCategories";
import TopProducts from "../../components/revenue/TopProducts";
import Filters from "../../components/dashboard/Filters";
import KPISection from "../../components/dashboard/KPISection";
import Panel from "../../components/ui/Panel";

export default function Dashboard() {
  return (
    <div id="dashboard-content" className="space-y-8">
      <WelcomeBanner />

      <Filters />

      <KPISection />

      {/* Revenue Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Revenue Trend">
          <RevenueTrend />
        </Panel>

        <Panel title="Revenue by State">
          <RevenueByState />
        </Panel>
      </div>

      {/* Payment + AI */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Global Markets & Payments">
          <PaymentChart />
        </Panel>

        <Panel title="AI Business Insights">
          <AIInsights />
        </Panel>
      </div>

      {/* Top Categories + Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel title="Top Categories">
          <TopCategories />
        </Panel>

        <Panel title="Top Selling Products">
          <TopProducts />
        </Panel>
      </div>
    </div>
  );
}
