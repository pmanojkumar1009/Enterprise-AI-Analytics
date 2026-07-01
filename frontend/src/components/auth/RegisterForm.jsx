import { useState } from "react";
import { registerUser } from "../../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AuthCard from "./AuthCard";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      !formData.first_name ||
      !formData.last_name ||
      !formData.email ||
      !formData.phone_number ||
      !formData.password ||
      !formData.confirm_password
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await registerUser({
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone_number: formData.phone_number,
        password: formData.password,
      });

      if (response.success) {
        setMessage(
          "🎉 Registration successful! Your request has been submitted for administrator approval."
        );

        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          phone_number: "",
          password: "",
          confirm_password: "",
        });

        setTimeout(() => {
          navigate("/");
        }, 3000);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to register. Please try again."
      );
    }

    setLoading(false);
  }

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Join Enterprise AI Analytics"
    >
      <div className="mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition font-medium"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          name="first_name"
          placeholder="First Name"
          value={formData.first_name}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          name="last_name"
          placeholder="Last Name"
          value={formData.last_name}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          name="password"
          type="password"
          placeholder="Create Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <input
          name="confirm_password"
          type="password"
          placeholder="Confirm Password"
          value={formData.confirm_password}
          onChange={handleChange}
          className="w-full rounded-xl bg-slate-900/60 border border-slate-700 px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        />

        {message && (
          <div className="rounded-xl border border-green-500 bg-green-500/10 p-4 text-green-400">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="pt-2 text-center text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            to="/"
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            Sign In
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}