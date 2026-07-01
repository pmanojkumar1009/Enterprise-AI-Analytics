import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function Card({
  title,
  value,
  icon,
  color = "blue",
  change = "+12%",
  subtitle = "Compared to last month",
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl"
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-400">

            {title}

          </p>

          <h2 className="text-4xl font-bold mt-3">

            <CountUp

              end={value}

              separator=","

              duration={2}

            />

          </h2>

        </div>

        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-${color}-600`}
        >
          {icon}
        </div>

      </div>

      <div className="mt-6">

        <p className="text-green-400 font-semibold">

          {change}

        </p>

        <p className="text-slate-500">

          {subtitle}

        </p>

      </div>

    </motion.div>
  );
}