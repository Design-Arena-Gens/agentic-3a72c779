import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupRequest } from "../api/auth.js";
import { FormField } from "../components/FormField.jsx";
import { GENDER_OPTIONS } from "../data/gender.js";
import { useAuth } from "../context/AuthContext.jsx";

export const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await signupRequest({
        ...form,
        age: Number(form.age),
      });
      login(response.data);
      setSuccess(true);
      setTimeout(() => {
        navigate("/profile-setup", { replace: true });
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to sign up. Please review your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sand via-forest/10 to-sand px-4">
      <div className="w-full max-w-2xl rounded-3xl border border-forest/10 bg-white/85 p-10 shadow-card">
        <h2 className="font-display text-3xl text-forest">
          Join AnnapurnaAI
        </h2>
        <p className="mt-2 text-sm text-earth/70">
          Create your account to receive personalized ayurvedic nourishment.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 md:grid-cols-2">
          <FormField
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Arjun Mehta"
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
          <FormField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            autoComplete="new-password"
          />
          <FormField
            label="Age"
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            placeholder="28"
          />
          <div className="md:col-span-2">
            <FormField
              label="Gender"
              name="gender"
              type="select"
              value={form.gender}
              onChange={handleChange}
              options={GENDER_OPTIONS}
            />
          </div>
          {error && (
            <p className="md:col-span-2 rounded-2xl border border-clay/30 bg-clay/10 p-3 text-sm text-clay">
              {error}
            </p>
          )}
          {success && (
            <p className="md:col-span-2 rounded-2xl border border-forest/20 bg-forest/10 p-3 text-sm text-forest">
              Account created! Redirecting to profile setup...
            </p>
          )}
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-forest/60"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
