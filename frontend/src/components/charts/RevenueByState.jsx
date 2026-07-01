import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getRevenueByState } from "../../services/revenueService";
import { useTheme } from "../../context/ThemeContext";
import usStatesPaths from "../../assets/us-states-paths.json";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
  CartesianGrid,
} from "recharts";

export default function RevenueByState({ height = 380 }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("map"); // Default to interactive SVG map view
  const [hoveredState, setHoveredState] = useState(null);
  const { dataset, state, setState, setSelectedState, category, dateRange } = useFilters();
  const { theme } = useTheme();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getRevenueByState({
          dataset,
          state,
          category,
          dateRange,
        });
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [dataset, state, category, dateRange]);

  if (loading) {
    return (
      <div style={{ height: `${height}px` }} className="w-full flex items-center justify-center">
        <div className="w-full h-full bg-slate-800/30 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div style={{ height: `${height}px` }} className="flex flex-col items-center justify-center text-slate-400">
        <div className="text-4xl mb-3">🗺️</div>
        <p className="font-medium">No state data available</p>
      </div>
    );
  }

  // Normalize state sales colors
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);
  const isLight = theme === "light";

  const getShadingColor = (stateId) => {
    const stateData = data.find((d) => d.customer_state === stateId);
    const revenue = stateData ? stateData.revenue : 0;
    const ratio = revenue / maxRevenue;

    const isActive = state === stateId;

    if (isActive) {
      return isLight ? "#2563EB" : "#6366F1"; // Highlight active state
    }

    if (revenue === 0) {
      return isLight ? "#F8FAFC" : "#1E293B"; // Empty state base fill
    }

    if (isLight) {
      // Light theme blue scale (95% lightness to 42% lightness)
      const lightness = 94 - ratio * 50;
      return `hsl(220, 85%, ${lightness}%)`;
    } else {
      // Dark theme indigo/blue scale (16% lightness to 58% lightness)
      const lightness = 18 + ratio * 40;
      return `hsl(235, 70%, ${lightness}%)`;
    }
  };

  const handleStateClick = (stateId) => {
    const targetState = state === stateId ? "All" : stateId;
    setState(targetState);
    setSelectedState(targetState); // Sync global filter drop-down selections
  };

  return (
    <div className="flex flex-col justify-between" style={{ height: `${height}px` }}>
      {/* View Switcher Header */}
      <div className="flex justify-between items-center mb-1">
        <div className="text-[11px] text-slate-400 font-medium">
          {view === "map" 
            ? "Click geographical state outline to filter globally" 
            : "Top 10 performing states"}
        </div>
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setView("map")}
            className={`px-3 py-1 rounded-lg transition font-medium ${
              view === "map"
                ? "bg-blue-600 text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            US Map View
          </button>
          <button
            onClick={() => setView("chart")}
            className={`px-3 py-1 rounded-lg transition font-medium ${
              view === "chart"
                ? "bg-blue-600 text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Bar Chart
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0">
        {view === "chart" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
              <XAxis
                dataKey="customer_state"
                stroke="#94A3B8"
                fontSize={12}
                tick={{ fill: '#94A3B8' }}
                axisLine={{ stroke: '#334155' }}
              />
              <YAxis
                stroke="#94A3B8"
                fontSize={12}
                tick={{ fill: '#94A3B8' }}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                axisLine={{ stroke: '#334155' }}
              />
              <ChartTooltip
                contentStyle={{
                  backgroundColor: '#1E293B',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#E2E8F0',
                }}
                formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar
                dataKey="revenue"
                fill="#6366F1"
                radius={[6, 6, 0, 0]}
                animationDuration={800}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          /* High-Fidelity Geographical US SVG Map */
          <div className="flex flex-col h-full justify-between py-1">
            <div className="w-full flex-1 flex items-center justify-center min-h-0">
              <svg 
                viewBox="192 9 1028 746" 
                className="w-full max-h-[250px] transition-colors duration-300"
              >
                {usStatesPaths.map((pathObj) => {
                  const stateId = pathObj.id;
                  const isActive = state === stateId;
                  const isHovered = hoveredState?.state === stateId;
                  const fillColor = getShadingColor(stateId);
                  
                  // Dynamic borders
                  let strokeColor = isLight ? "#CBD5E1" : "#0F172A";
                  let strokeWidth = "0.8";
                  if (isActive) {
                    strokeColor = isLight ? "#1E3A8A" : "#60A5FA";
                    strokeWidth = "2.5";
                  } else if (isHovered) {
                    strokeColor = isLight ? "#475569" : "#E2E8F0";
                    strokeWidth = "1.8";
                  }

                  return (
                    <path
                      key={stateId}
                      d={pathObj.d}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      onClick={() => handleStateClick(stateId)}
                      onMouseEnter={() => {
                        const stateVal = data.find((d) => d.customer_state === stateId);
                        setHoveredState({
                          state: stateId,
                          name: pathObj.name,
                          revenue: stateVal ? stateVal.revenue : 0,
                        });
                      }}
                      onMouseLeave={() => setHoveredState(null)}
                      style={{
                        transition: "fill 0.25s ease, stroke 0.2s ease, stroke-width 0.2s ease",
                        cursor: "pointer",
                      }}
                      className="hover:brightness-[1.05] hover:scale-[1.005] origin-center"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Hover details status bar */}
            <div className="mt-1 p-2 bg-slate-950/60 border border-slate-850 rounded-xl text-center text-xs text-slate-300">
              {hoveredState ? (
                <div>
                  <span className="font-bold text-white">{hoveredState.name} ({hoveredState.state})</span>
                  <span className="mx-2 text-slate-500">•</span>
                  <span>Revenue: </span>
                  <span className="font-semibold text-emerald-400">${hoveredState.revenue.toLocaleString()}</span>
                  {hoveredState.revenue > 0 && (
                    <>
                      <span className="mx-2 text-slate-500">•</span>
                      <span>Contribution: </span>
                      <span className="font-semibold text-blue-400">{((hoveredState.revenue / data.reduce((a, b) => a + b.revenue, 0)) * 100).toFixed(1)}%</span>
                    </>
                  )}
                </div>
              ) : state !== "All" ? (
                <div>
                  Active Filter: <span className="font-bold text-blue-400">{state}</span> (Click state outline again or reset filters to clear).
                </div>
              ) : (
                <div className="text-slate-500">
                  Hover over a state geographical boundary to examine sales distribution.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
