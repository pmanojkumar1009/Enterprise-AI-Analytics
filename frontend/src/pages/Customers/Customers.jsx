import CustomerKPIs from "../../components/customers/CustomerKPIs";
import CustomerGrowthChart from "../../components/customers/CustomerGrowthChart";
import CustomerStateChart from "../../components/customers/CustomerStateChart";
import TopCustomerCities from "../../components/customers/TopCustomerCities";
import TopCustomers from "../../components/customers/TopCustomers";
import CustomerTable from "../../components/customers/CustomerTable";
import CustomerInsights from "../../components/customers/CustomerInsights";

import Panel from "../../components/ui/Panel";

export default function Customers() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Customer Analytics
        </h1>

        <p className="text-slate-400 mt-2">
          Analyze customer growth, distribution and spending behavior.
        </p>
      </div>

      <CustomerKPIs />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <Panel title="Customer Growth">
          <CustomerGrowthChart />
        </Panel>

        <Panel title="Customers by State">
          <CustomerStateChart />
        </Panel>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <Panel title="Top Customer Cities">
          <TopCustomerCities />
        </Panel>

        <Panel title="Top Customers">
          <TopCustomers />
        </Panel>

      </div>

      <Panel title="Recent Customer Transactions">
        <CustomerTable />
      </Panel>

      <Panel title="AI Customer Insights">
        <CustomerInsights />
      </Panel>

    </div>
  );
}