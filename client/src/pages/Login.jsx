import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginRequest } from "../api/auth.js";
import { FormField } from "../components/FormField.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await loginRequest(form);
      login(response.data);
      if (response.data.user?.profile?.isCompleted) {
        navigate("/dashboard");
      } else {
        navigate("/profile-setup");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to login. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sand via-sand to-forest/20 px-4">
      <div className="w-full max-w-xl rounded-3xl border border-forest/10 bg-white/80 p-10 shadow-card">
        <h2 className="font-display text-3xl text-forest">
          Welcome back to AnnapurnaAI
        </h2>
        <p className="mt-2 text-sm text-earth/70">
          Enter your details to continue your mindful nourishment.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <FormField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
          />
          <FormField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
          />
          {error && (
            <p className="rounded-2xl border border-clay/30 bg-clay/10 p-3 text-sm text-clay">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-forest/60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-sm text-earth/80">
          New to AnnapurnaAI?{" "}
          <Link to="/signup" className="text-forest underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};
