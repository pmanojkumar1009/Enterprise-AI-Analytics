import { motion } from "framer-motion";

export default function Panel({
  title,
  children,
  action,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2, boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.3)" }}
      className="bg-gradient-to-br from-slate-900 to-slate-800/90 border border-slate-700/50 rounded-2xl p-6 shadow-lg backdrop-blur-sm"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-white tracking-tight">
          {title}
        </h2>
        {action && (
          <div className="flex items-center gap-2">
            {action}
          </div>
        )}
      </div>
      {children}
    </motion.div>
  );
}