export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl p-8">

      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg">
          📊
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-bold text-white text-center">
        {title}
      </h1>

      <p className="text-slate-300 text-center mt-2 mb-8">
        {subtitle}
      </p>

      {children}
    </div>
  );
}