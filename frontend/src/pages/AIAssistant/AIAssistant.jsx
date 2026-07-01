import { useState, useEffect, useRef } from "react";
import { useFilters } from "../../context/FilterContext";
import Filters from "../../components/dashboard/Filters";
import { getAIInsights, askAI } from "../../services/aiAssistantService";
import { Bot, User, Send, Sparkles, AlertCircle, Trash2, Loader2 } from "lucide-react";

function MarkdownRenderer({ content }) {
  if (!content) return null;

  const lines = content.split("\n");
  let inList = false;
  const listItems = [];
  const elements = [];

  const parseInlineBold = (text) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-bold text-slate-100">{part}</strong>;
      }
      return part;
    });
  };

  const flushList = (key) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${key}`} className="space-y-1.5 my-2 pl-4 list-disc text-slate-350">
          {[...listItems]}
        </ul>
      );
      listItems.length = 0;
      inList = false;
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.startsWith("### ")) {
      flushList(index);
      elements.push(
        <h3 key={index} className="text-base font-bold text-blue-400 mt-4 mb-2 flex items-center gap-2 border-b border-slate-800/60 pb-1">
          {parseInlineBold(trimmed.substring(4))}
        </h3>
      );
    } else if (trimmed.startsWith("#### ")) {
      flushList(index);
      elements.push(
        <h4 key={index} className="text-sm font-bold text-slate-200 mt-3 mb-1.5">
          {parseInlineBold(trimmed.substring(5))}
        </h4>
      );
    } else if (trimmed.startsWith("## ")) {
      flushList(index);
      elements.push(
        <h2 key={index} className="text-lg font-extrabold text-white mt-4 mb-2 border-b border-slate-800 pb-1">
          {parseInlineBold(trimmed.substring(3))}
        </h2>
      );
    } else if (trimmed.startsWith("# ")) {
      flushList(index);
      elements.push(
        <h1 key={index} className="text-xl font-black text-white mt-5 mb-3">
          {parseInlineBold(trimmed.substring(2))}
        </h1>
      );
    } else if (trimmed.startsWith("• ") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      inList = true;
      const bulletText = trimmed.substring(2);
      listItems.push(
        <li key={`li-${index}`} className="text-slate-300 leading-relaxed text-sm">
          {parseInlineBold(bulletText)}
        </li>
      );
    } else if (trimmed === "") {
      flushList(index);
    } else {
      flushList(index);
      elements.push(
        <p key={index} className="text-slate-300 leading-relaxed text-sm mb-2">
          {parseInlineBold(line)}
        </p>
      );
    }
  });

  flushList(lines.length);

  return <div className="space-y-1">{elements}</div>;
}

export default function AIAssistant() {
  const { state, category, dateRange } = useFilters();
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("copilot_chat_history");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse chat history:", e);
      }
    }
    return [
      {
        sender: "bot",
        text: "Hello! I am your AI Business Analyst. I can query the Amazon Orders Ledger database, apply active dashboard filters, and run Python-based business rules to format summaries. How can I assist you today?",
        time: new Date().toISOString(),
      },
    ];
  });
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState([]);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insightsError, setInsightsError] = useState(null);

  const chatEndRef = useRef(null);

  // Load insights whenever filters change
  useEffect(() => {
    async function fetchInsights() {
      setInsightsLoading(true);
      setInsightsError(null);
      try {
        const data = await getAIInsights({ state, category, dateRange });
        setInsights(data);
      } catch (err) {
        console.error(err);
        setInsightsError("Could not retrieve insights for selected filters.");
      } finally {
        setInsightsLoading(false);
      }
    }
    fetchInsights();
  }, [state, category, dateRange]);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Save chat history to localStorage
  useEffect(() => {
    localStorage.setItem("copilot_chat_history", JSON.stringify(messages));
  }, [messages]);

  const handleAsk = async (e) => {
    if (e) e.preventDefault();
    const queryText = question.trim();
    if (!queryText || loading) return;

    // Add user message
    const userMsg = { sender: "user", text: queryText, time: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const filters = { state, category, dateRange };
      const response = await askAI(queryText, filters);

      const botMsg = { sender: "bot", text: response.answer, time: new Date().toISOString() };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg = {
        sender: "bot",
        text: "I encountered an error querying the Amazon Orders database. Please check your database connection or try rephrasing your query.",
        isError: true,
        time: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    const initial = [
      {
        sender: "bot",
        text: "Hello! I am your AI Business Analyst. I can query the Amazon Orders Ledger database, apply active dashboard filters, and run Python-based business rules to format summaries. How can I assist you today?",
        time: new Date().toISOString(),
      },
    ];
    setMessages(initial);
    localStorage.setItem("copilot_chat_history", JSON.stringify(initial));
  };

  const suggestedQuestions = [
    "Which category generated the highest revenue?",
    "Show sales in Texas.",
    "Which brands are growing fastest?",
    "What payment method is most popular?",
    "Compare this month vs previous month.",
    "Why did revenue decrease?",
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white flex items-center gap-3">
            <Bot className="text-blue-500" size={36} />
            AI Business Assistant
          </h1>
          <p className="text-slate-400 mt-2">
            Ask questions, run database analytics, and fetch formatted insights.
          </p>
        </div>
        <Filters />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Chat Interface */}
        <div className="lg:col-span-3 flex flex-col bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl min-h-[600px]">
          {/* Chat Header */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-slate-200">
                Connected to `enterprise_ai_amazon`
              </span>
            </div>
            <button
              onClick={clearChat}
              className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-900 transition duration-200 flex items-center gap-1.5 text-xs font-medium"
              title="Clear chat history"
            >
              <Trash2 size={14} />
              Clear Chat
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto max-h-[450px] space-y-6">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-4 ${
                  msg.sender === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                    msg.sender === "user"
                      ? "bg-blue-600/10 border-blue-500/30 text-blue-400"
                      : msg.isError
                      ? "bg-red-600/10 border-red-500/30 text-red-400"
                      : "bg-indigo-600/10 border-indigo-500/30 text-indigo-400"
                  }`}
                >
                  {msg.sender === "user" ? <User size={18} /> : <Bot size={18} />}
                </div>

                {/* Message bubble */}
                <div
                  className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-tr-none shadow-md"
                      : msg.isError
                      ? "bg-red-950/20 border border-red-500/30 text-red-200 rounded-tl-none"
                      : "bg-slate-850 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  <MarkdownRenderer content={msg.text} />
                  <span
                    className={`block mt-2 text-[10px] ${
                      msg.sender === "user" ? "text-blue-200" : "text-slate-500"
                    }`}
                  >
                    {new Date(msg.time).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}

            {/* Skeleton Loading State */}
            {loading && (
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
                  <Bot size={18} className="animate-bounce" />
                </div>
                <div className="bg-slate-850 border border-slate-800 rounded-2xl rounded-tl-none p-4 max-w-[80%] space-y-2.5 w-64 shadow-sm">
                  <div className="h-2.5 bg-slate-700/60 rounded-full w-full animate-pulse" />
                  <div className="h-2.5 bg-slate-700/60 rounded-full w-5/6 animate-pulse" />
                  <div className="h-2.5 bg-slate-700/60 rounded-full w-2/3 animate-pulse" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested Questions Deck */}
          <div className="px-6 py-3 bg-slate-950/30 border-t border-slate-800/80">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-slate-500 font-semibold mr-1">
                Suggested Queries:
              </span>
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuestion(q)}
                  className="text-xs bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg transition duration-200"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Form Input */}
          <div className="bg-slate-950 px-6 py-4 border-t border-slate-800">
            <form onSubmit={handleAsk} className="flex gap-3">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about revenue trends, order counts, customer segments..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition duration-200"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-800 disabled:text-slate-600 px-5 rounded-xl text-white font-semibold transition duration-200 flex items-center justify-center shrink-0 hover:shadow-lg hover:shadow-blue-500/10"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Active Business Insights Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 flex flex-col">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="text-amber-500 shrink-0" size={18} />
            <h2 className="text-lg font-bold text-white">Dynamic Insights</h2>
          </div>

          {/* Active Filter Scope Info */}
          <div className="bg-slate-950 rounded-xl p-3 border border-slate-850 text-[11px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300">Active Scope:</p>
            <p>📍 State: <span className="text-blue-400 font-medium">{state}</span></p>
            <p>📂 Category: <span className="text-blue-400 font-medium">{category}</span></p>
            <p>📅 Range: <span className="text-blue-400 font-medium">{dateRange}</span></p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[350px]">
            {insightsLoading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="bg-slate-850/50 border border-slate-800/80 rounded-xl p-4 space-y-3 animate-pulse">
                  <div className="h-3 bg-slate-700/60 rounded-full w-2/3" />
                  <div className="h-2.5 bg-slate-700/60 rounded-full w-full" />
                  <div className="h-2.5 bg-slate-700/60 rounded-full w-4/5" />
                </div>
              ))
            ) : insightsError ? (
              <div className="flex flex-col items-center justify-center text-center py-6 text-slate-500">
                <AlertCircle size={24} className="text-red-500/80 mb-2" />
                <p className="text-xs">{insightsError}</p>
              </div>
            ) : insights.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No automatic insights generated for the current scope.
              </div>
            ) : (
              insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="bg-slate-850/80 border border-slate-800 rounded-xl p-4 space-y-2 hover:border-slate-750 transition duration-200 shadow-sm"
                >
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {insight.category}
                  </p>
                  <p className="text-xs text-slate-200 leading-normal">
                    {insight.insight}
                  </p>
                  <p className="text-[11px] text-amber-400/90 italic">
                    {insight.recommendation}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

