import Filters from "../../components/dashboard/Filters";
import OrderStatusAnalysis from "../../components/sales/OrderStatusAnalysis";
import CountryAnalysis from "../../components/sales/CountryAnalysis";
import StateAnalysis from "../../components/sales/StateAnalysis";
import BrandAnalysis from "../../components/sales/BrandAnalysis";
import SellerAnalysis from "../../components/sales/SellerAnalysis";
import ShippingAnalysis from "../../components/sales/ShippingAnalysis";
import DiscountAnalysis from "../../components/sales/DiscountAnalysis";
import TaxAnalysis from "../../components/sales/TaxAnalysis";
import SalesPerformanceInsights from "../../components/sales/SalesPerformanceInsights";
import Panel from "../../components/ui/Panel";

export default function SalesPerformance() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">Sales Performance</h1>
          <p className="text-slate-400 mt-2">
            Comprehensive sales analytics and performance metrics.
          </p>
        </div>
        <Filters />
      </div>

      {/* AI Insights */}
      <Panel title="AI Executive Insights">
        <SalesPerformanceInsights />
      </Panel>

      {/* Order Status */}
      <Panel title="Order Status Analysis">
        <OrderStatusAnalysis />
      </Panel>

      {/* Geographic Analysis */}
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Country Analysis">
          <CountryAnalysis />
        </Panel>

        <Panel title="State Analysis">
          <StateAnalysis />
        </Panel>
      </div>

      {/* Brand & Seller Analysis */}
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Brand Analysis">
          <BrandAnalysis />
        </Panel>

        <Panel title="Seller Analysis">
          <SellerAnalysis />
        </Panel>
      </div>

      {/* Shipping Analysis */}
      <Panel title="Shipping Analysis">
        <ShippingAnalysis />
      </Panel>

      {/* Discount & Tax Analysis */}
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Discount Analysis">
          <DiscountAnalysis />
        </Panel>

        <Panel title="Tax Analysis">
          <TaxAnalysis />
        </Panel>
      </div>
    </div>
  );
}