import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchProfileRequest,
  updateProfileRequest,
} from "../api/auth.js";
import { FormField } from "../components/FormField.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { ACTIVITY_LEVELS } from "../data/activityLevels.js";
import { DISEASE_OPTIONS } from "../data/diseases.js";
import { useAuth } from "../context/AuthContext.jsx";

export const ProfileSetup = () => {
  const navigate = useNavigate();
  const { updateUser } = useAuth();
  const [form, setForm] = useState({
    height: "",
    weight: "",
    activityLevel: "",
    diseases: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetchProfileRequest();
        if (response.data?.profile) {
          const { profile } = response.data;
          setForm({
            height: profile.height ?? "",
            weight: profile.weight ?? "",
            activityLevel: profile.activityLevel ?? "",
            diseases: profile.diseases ?? [],
          });
        }
      } catch (err) {
        setError("Unable to load profile details.");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDiseasesChange = (event) => {
    const { options } = event.target;
    const selected = Array.from(options)
      .filter((option) => option.selected)
      .map((option) => option.value);
    setForm((prev) => ({ ...prev, diseases: selected }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const response = await updateProfileRequest({
        height: Number(form.height),
        weight: Number(form.weight),
        activityLevel: form.activityLevel,
        diseases: form.diseases,
      });
      updateUser(response.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save profile. Please review your entries."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Preparing your wellness canvas..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sand via-forest/10 to-sand px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-3xl border border-forest/10 bg-white/90 p-10 shadow-card">
        <h2 className="font-display text-3xl text-forest">
          Complete Your Wellness Portrait
        </h2>
        <p className="mt-2 text-sm text-earth/70">
          Share your body metrics and current conditions to unlock tailored
          nourishment. Ayurveda meets precision wellness.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 md:grid-cols-2">
          <FormField
            label="Height (cm)"
            name="height"
            type="number"
            value={form.height}
            onChange={handleChange}
            placeholder="170"
          />
          <FormField
            label="Weight (kg)"
            name="weight"
            type="number"
            value={form.weight}
            onChange={handleChange}
            placeholder="65"
          />
          <div className="md:col-span-2">
            <FormField
              label="Activity Level"
              name="activityLevel"
              type="select"
              value={form.activityLevel}
              onChange={handleChange}
              options={ACTIVITY_LEVELS}
            />
          </div>
          <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium text-forest">
            <span>Existing Conditions</span>
            <select
              multiple
              value={form.diseases}
              onChange={handleDiseasesChange}
              className="h-36 rounded-2xl border border-forest/20 bg-white/80 px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
            >
              {DISEASE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span className="text-xs font-normal text-earth/60">
              Hold down Ctrl (Windows) or Command (Mac) to select multiple
              conditions.
            </span>
          </label>
          {error && (
            <p className="md:col-span-2 rounded-2xl border border-clay/30 bg-clay/10 p-3 text-sm text-clay">
              {error}
            </p>
          )}
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-forest/60"
            >
              {saving ? "Saving..." : "Save & View Dashboard"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
