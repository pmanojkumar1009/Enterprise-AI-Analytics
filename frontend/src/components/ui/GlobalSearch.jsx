import { useState, useEffect, useRef } from "react";
import { globalSearch } from "../../services/searchService";
import { useFilters } from "../../context/FilterContext";
import {
  Search,
  X,
  User,
  Package,
  Tag,
  Folder,
  Store,
  MapPin,
  Globe,
  Map,
  ClipboardList,
  Calendar,
  DollarSign,
  ChevronRight,
  TrendingUp,
  Loader2,
} from "lucide-react";


export default function GlobalSearch() {
  const { state, category, dateRange } = useFilters();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedResult, setSelectedResult] = useState(null);

  const inputRef = useRef(null);
  const resultsContainerRef = useRef(null);

  // Keyboard shortcut listener and custom open event
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
        setSelectedResult(null);
        setQuery("");
        setSelectedIndex(0);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") {
        if (selectedResult) {
          setSelectedResult(null);
        } else {
          setIsOpen(false);
        }
      }
    };

    const handleOpenSearch = () => {
      setIsOpen(true);
      setSelectedResult(null);
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-global-search", handleOpenSearch);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-global-search", handleOpenSearch);
    };
  }, [selectedResult]);

  // Handle keyboard navigation inside the list
  useEffect(() => {
    if (!isOpen || results.length === 0 || selectedResult) return;

    const handleListNavigation = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (results[selectedIndex]) {
          setSelectedResult(results[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleListNavigation);
    return () => window.removeEventListener("keydown", handleListNavigation);
  }, [isOpen, results, selectedIndex, selectedResult]);

  // Scroll active item into view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.querySelector(".search-item-active");
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  // Search execution
  useEffect(() => {
    if (query.length >= 2) {
      setLoading(true);
      setSelectedIndex(0);
      const timeout = setTimeout(async () => {
        try {
          const data = await globalSearch(query, { state, category, dateRange });
          setResults(data);
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setLoading(false);
        }
      }, 300);

      return () => clearTimeout(timeout);
    } else {
      setResults([]);
    }
  }, [query, state, category, dateRange]);

  const getTypeIcon = (type) => {
    switch (type) {
      case "Customer":
        return <User className="text-blue-400" size={18} />;
      case "Product":
        return <Package className="text-purple-400" size={18} />;
      case "Brand":
        return <Tag className="text-pink-400" size={18} />;
      case "Category":
        return <Folder className="text-emerald-400" size={18} />;
      case "Seller":
        return <Store className="text-amber-400" size={18} />;
      case "State":
        return <Map className="text-indigo-400" size={18} />;
      case "Country":
        return <Globe className="text-teal-400" size={18} />;
      case "City":
        return <MapPin className="text-red-400" size={18} />;
      case "Order":
        return <ClipboardList className="text-cyan-400" size={18} />;
      default:
        return <Search className="text-slate-400" size={18} />;
    }
  };

  const getResultSubtitle = (result) => {
    switch (result.type) {
      case "Customer":
        return `${result.location}, ${result.region} • ${result.order_count} orders`;
      case "Product":
        return `${result.category} • ${result.brand}`;
      case "Brand":
        return `${result.product_count} products • ${result.order_count} orders`;
      case "Category":
        return `${result.product_count} products • ${result.order_count} orders`;
      case "Seller":
        return `${result.customer_count} customers • ${result.order_count} orders`;
      case "State":
        return `${result.city_count} cities • ${result.customer_count} customers`;
      case "Country":
        return `${result.state_count} states • ${result.customer_count} customers`;
      case "City":
        return `${result.region}, ${result.country} • ${result.customer_count} customers`;
      case "Order":
        return `${new Date(result.date).toLocaleDateString()} • ${result.customer}`;
      default:
        return "";
    }
  };

  const getResultValue = (result) => {
    switch (result.type) {
      case "Customer":
        return `$${result.total_spent?.toLocaleString() || 0}`;
      case "Product":
      case "Brand":
      case "Category":
      case "Seller":
      case "State":
      case "Country":
      case "City":
        return `$${result.total_revenue?.toLocaleString() || 0}`;
      case "Order":
        return `$${result.total_amount?.toLocaleString() || 0}`;
      default:
        return "";
    }
  };

  // Grouped list rendering helper
  const groupedTypes = ["Customer", "Product", "Brand", "Category", "Seller", "Order", "City", "State", "Country"];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md transition-all duration-300">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[70vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 p-5 border-b border-slate-800 bg-slate-950">
          <Search className="text-slate-400" size={22} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type query (e.g. name, category, city) to search..."
            className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none text-base"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition"
            >
              <X size={16} />
            </button>
          )}
          <button
            onClick={() => setIsOpen(false)}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition"
          >
            Close
          </button>
        </div>

        {/* Results / Details Area */}
        <div className="flex-1 overflow-y-auto p-4 min-h-[250px]" ref={resultsContainerRef}>
          {selectedResult ? (
            /* Details Modal / Card Overlay */
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-6 relative animate-fadeIn">
              <button
                onClick={() => setSelectedResult(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 p-2 rounded-xl"
              >
                Back to List
              </button>

              <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl">
                  {getTypeIcon(selectedResult.type)}
                </div>
                <div>
                  <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest block">
                    {selectedResult.type} Entity details
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    {selectedResult.name}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 text-sm">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                  <span className="text-slate-400 text-xs block mb-1">Entity Identifier</span>
                  <span className="text-slate-200 font-mono select-all">
                    {selectedResult.id}
                  </span>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                  <span className="text-slate-400 text-xs block mb-1">
                    {selectedResult.type === "Order" ? "Order Status" : "Total Commercial Value"}
                  </span>
                  <span
                    className={`font-semibold ${
                      selectedResult.type === "Order"
                        ? "text-blue-400"
                        : "text-emerald-400 text-base"
                    }`}
                  >
                    {selectedResult.type === "Order"
                      ? selectedResult.status
                      : getResultValue(selectedResult)}
                  </span>
                </div>

                {/* Additional custom metrics based on type */}
                {selectedResult.type === "Customer" && (
                  <>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Location Address</span>
                      <span className="text-slate-200">
                        {selectedResult.location}, {selectedResult.region}, {selectedResult.country}
                      </span>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Purchase Volume</span>
                      <span className="text-slate-200 font-semibold">
                        {selectedResult.order_count} Orders Processed
                      </span>
                    </div>
                  </>
                )}

                {selectedResult.type === "Product" && (
                  <>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Catalog Category</span>
                      <span className="text-slate-200">{selectedResult.category}</span>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Manufacturer Brand</span>
                      <span className="text-slate-200 font-semibold">{selectedResult.brand}</span>
                    </div>
                  </>
                )}

                {selectedResult.type === "Order" && (
                  <>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Order Placement Date</span>
                      <span className="text-slate-200 flex items-center gap-1.5">
                        <Calendar size={14} className="text-slate-400" />
                        {new Date(selectedResult.date).toLocaleString()}
                      </span>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850 col-span-2">
                      <span className="text-slate-400 text-xs block mb-1">Ordered Item</span>
                      <span className="text-slate-200 font-medium block truncate">
                        {selectedResult.product}
                      </span>
                    </div>
                  </>
                )}

                {/* Cities, States, Countries */}
                {(selectedResult.type === "State" || selectedResult.type === "Country" || selectedResult.type === "City") && (
                  <>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Customer Footprint</span>
                      <span className="text-slate-200 font-semibold">
                        {selectedResult.customer_count} Unique Customers
                      </span>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                      <span className="text-slate-400 text-xs block mb-1">Total Transaction Count</span>
                      <span className="text-slate-200">{selectedResult.order_count} Orders</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : loading && query.length >= 2 ? (
            /* Loading State */
            <div className="p-8 text-center text-slate-400">
              <Loader2 className="animate-spin text-blue-500 mx-auto mb-3" size={36} />
              <p className="text-sm font-medium">Scanning Amazon orders ledger...</p>
            </div>
          ) : query.length < 2 ? (
            /* Initial Instruction Pane */
            <div className="p-8 text-center text-slate-400 space-y-4">
              <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center mx-auto text-slate-500">
                <Search size={32} />
              </div>
              <div>
                <p className="text-lg font-bold text-white">Global Command Palette</p>
                <p className="text-sm mt-1 max-w-sm mx-auto leading-relaxed">
                  Apply active filters and search dynamically across orders, customers, items, states, categories, and payment preference records.
                </p>
              </div>
              <div className="flex gap-2 justify-center text-xs text-slate-500 pt-2">
                <span>Active Scope:</span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-blue-400 font-medium">
                  {state}
                </span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-blue-400 font-medium">
                  {category}
                </span>
                <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-blue-400 font-medium">
                  {dateRange}
                </span>
              </div>
            </div>
          ) : results.length === 0 ? (
            /* Empty State */
            <div className="p-8 text-center text-slate-500">
              <p className="text-base font-semibold text-slate-400">No ledger entries match search</p>
              <p className="text-xs mt-1">Verify filters or try alternate terms.</p>
            </div>
          ) : (
            /* Grouped Results Deck */
            <div className="space-y-4">
              {groupedTypes.map((type) => {
                const groupItems = results.filter((r) => r.type === type);
                if (groupItems.length === 0) return null;

                return (
                  <div key={type} className="space-y-1">
                    <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest px-3 pt-2">
                      {type}s
                    </h4>
                    <div className="space-y-0.5">
                      {groupItems.map((result) => {
                        const globalIndex = results.indexOf(result);
                        const isActive = globalIndex === selectedIndex;

                        return (
                          <div
                            key={`${result.type}-${result.id}-${globalIndex}`}
                            onClick={() => setSelectedResult(result)}
                            className={`flex items-center gap-3.5 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
                              isActive
                                ? "bg-blue-600 text-white shadow-lg search-item-active"
                                : "hover:bg-slate-850 text-slate-300"
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg ${
                                isActive ? "bg-white/20 text-white" : "bg-slate-950 border border-slate-850"
                              }`}
                            >
                              {getTypeIcon(result.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                className={`text-sm font-semibold truncate ${
                                  isActive ? "text-white" : "text-white"
                                }`}
                              >
                                {result.name}
                              </p>
                              <p
                                className={`text-xs mt-0.5 truncate ${
                                  isActive ? "text-blue-100" : "text-slate-400"
                                }`}
                              >
                                {getResultSubtitle(result)}
                              </p>
                            </div>
                            <div className="text-right shrink-0 flex items-center gap-2">
                              <span
                                className={`text-xs font-semibold ${
                                  isActive ? "text-white" : "text-emerald-400"
                                }`}
                              >
                                {getResultValue(result)}
                              </span>
                              <ChevronRight
                                size={14}
                                className={isActive ? "text-white" : "text-slate-650"}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950 flex justify-between items-center text-[10px] text-slate-500">
          <div>
            <span>Use </span>
            <kbd className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded font-bold">↑</kbd>{" "}
            <kbd className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded font-bold">↓</kbd>{" "}
            <span> to navigate • </span>
            <kbd className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded font-bold">Enter</kbd>{" "}
            <span> to select</span>
          </div>
          <div>
            <kbd className="px-1 py-0.5 bg-slate-900 border border-slate-800 rounded font-bold">Esc</kbd>{" "}
            <span> to exit</span>
        </div>
      </div>
    </div>
  </div>
);
}



