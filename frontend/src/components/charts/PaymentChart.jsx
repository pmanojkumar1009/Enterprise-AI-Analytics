import { useEffect, useState } from "react";
import { getPaymentDistribution } from "../../services/revenueService";
import { getCountries } from "../../services/dashboardService";
import { useFilters } from "../../context/FilterContext";
import { useTheme } from "../../context/ThemeContext";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  Label,
} from "recharts";

const COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

const PAYMENT_LABELS = {};

export default function PaymentChart({ theme: themeProp }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("countries"); // Default to "countries" for global market visualization
  const { dataset, state, category, dateRange } = useFilters();
  const { theme: contextTheme } = useTheme();

  const theme = themeProp || contextTheme;
  const isLight = theme === "light";
  const textColor = isLight ? "#0F172A" : "#ffffff";
  const subTextColor = isLight ? "#475569" : "#94A3B8";
  const legendColor = isLight ? "#334155" : "#E2E8F0";

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        if (view === "payments") {
          const result = await getPaymentDistribution({
            dataset,
            state,
            category,
            dateRange,
          });
          const formattedData = result.map((item) => ({
            ...item,
            payment_type: PAYMENT_LABELS[item.payment_type] || item.payment_type,
          }));
          setData(formattedData);
        } else {
          // Fetch country revenue
          const result = await getCountries({
            state,
            category,
            dateRange,
          });
          setData(result);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [view, dataset, state, category, dateRange]);

  if (loading) {
    return (
      <div className="h-[380px] flex items-center justify-center">
        <div className="w-full h-full bg-slate-800/30 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-[380px] flex flex-col items-center justify-center text-slate-400">
        <div className="text-4xl mb-3">🌐</div>
        <p className="font-medium">No market data available</p>
      </div>
    );
  }

  const isPayments = view === "payments";
  
  // Calculate center display metrics
  const centerValue = isPayments
    ? data.reduce((sum, item) => sum + item.total, 0)
    : data.reduce((sum, item) => sum + item.revenue, 0);

  const formattedCenterValue = isPayments
    ? centerValue.toLocaleString()
    : `$${(centerValue / 1000000).toFixed(1)}M`;

  return (
    <div className="flex flex-col h-[380px] justify-between">
      {/* View Switcher Header */}
      <div className="flex justify-between items-center mb-1">
        <div className="text-[11px] text-slate-400 font-medium">
          {isPayments 
            ? "Customer transaction payment channels" 
            : "Global distribution of enterprise revenue"}
        </div>
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setView("countries")}
            className={`px-3 py-1 rounded-lg transition font-medium ${
              !isPayments
                ? "bg-blue-600 text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Global Markets
          </button>
          <button
            onClick={() => setView("payments")}
            className={`px-3 py-1 rounded-lg transition font-medium ${
              isPayments
                ? "bg-blue-600 text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Payments
          </button>
        </div>
      </div>

      {/* Pie Chart Area */}
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey={isPayments ? "total" : "revenue"}
              nameKey={isPayments ? "payment_type" : "country"}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={95}
              paddingAngle={3}
              label={false}
              labelLine={false}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell
                  key={isPayments ? entry.payment_type : entry.country}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
              <Label
                position="center"
                content={() => (
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x="50%"
                      dy="-8"
                      fill={textColor}
                      fontSize="20"
                      fontWeight="700"
                    >
                      {formattedCenterValue}
                    </tspan>
                    <tspan x="50%" dy="22" fill={subTextColor} fontSize="12">
                      {isPayments ? "Payments" : "Total Revenue"}
                    </tspan>
                  </text>
                )}
              />
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E293B',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#E2E8F0',
              }}
              formatter={(value) => [
                isPayments ? value.toLocaleString() : `$${value.toLocaleString()}`, 
                isPayments ? 'Orders' : 'Revenue'
              ]}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => (
                <span style={{ color: legendColor, fontSize: '13px' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}


