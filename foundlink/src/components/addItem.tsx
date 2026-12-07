
"use client";

import { useState } from "react";

export default function AddItem() {
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [dateLost, setDateLost] = useState("");

  const [recoveryMethod, setRecoveryMethod] = useState("inPerson");
  const [visibility, setVisibility] = useState("registeredOnly");

  const [fileName, setFileName] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const categories = [
    "Electronics",
    "Fashion",
    "Home & Living",
    "Books",
    "Sports",
    "Other",
  ];

  const cities = [
    "Colombo",
    "Kandy",
    "Galle",
    "Jaffna",
    "Kurunegala",
    "Negombo",
    "Other",
  ];

  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const maxDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      formData.append("type", "lost");

      const res = await fetch("/api/addItem", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to add item.");
        return;
      }

      setSuccess("Item Added Successfully");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-16 text-white">

      <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">

        {/* Page heading */}
        <div className="mb-8 text-center">

          <h1 className="mt-5 text-4xl font-black text-white">
            Add Lost Item
          </h1>

          <p className="mt-3 text-slate-300">
            Submit item details to help others identify and return it safely.
          </p>

        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-300">
              Category
            </label>

            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              <option value="">Select a category</option>

              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-300">
              Title
            </label>

            <input
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="e.g., iPhone 12 128GB"
              required
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-300">
              Description
            </label>

            <textarea
              rows={5}
              name="description"
              placeholder="Write item details..."
              required
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          {/* City */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-300">
              City
            </label>

            <select
              name="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              <option value="">Select a city</option>

              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Date Lost */}
          <div>
            <label
              htmlFor="dateLost"
              className="mb-2 block text-sm font-bold text-slate-300"
            >
              Date Lost
            </label>

            <input
              id="dateLost"
              type="date"
              name="dateLost"
              value={dateLost}
              onChange={(e) => setDateLost(e.target.value)}
              max={maxDate}
              required
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none [color-scheme:dark] focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          {/* Preferred Recovery Method */}
          <fieldset>
            <legend className="mb-3 block text-sm font-bold text-slate-300">
              Preferred Recovery Method
            </legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {/* In Person */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 hover:border-emerald-400 ${
                  recoveryMethod === "inPerson"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-slate-900"
                }`}
              >
                <input
                  type="radio"
                  name="recoveryMethod"
                  value="inPerson"
                  checked={recoveryMethod === "inPerson"}
                  onChange={(e) => setRecoveryMethod(e.target.value)}
                  required
                  className="h-4 w-4 cursor-pointer accent-emerald-400"
                />

                <div>
                  <p className="font-semibold">In Person</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Collect the item personally
                  </p>
                </div>
              </label>

              {/* Postal */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 hover:border-emerald-400 ${
                  recoveryMethod === "postal"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-slate-900"
                }`}
              >
                <input
                  type="radio"
                  name="recoveryMethod"
                  value="postal"
                  checked={recoveryMethod === "postal"}
                  onChange={(e) => setRecoveryMethod(e.target.value)}
                  required
                  className="h-4 w-4 cursor-pointer accent-emerald-400"
                />

                <div>
                  <p className="font-semibold">Postal</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Receive the item by post
                  </p>
                </div>
              </label>

            </div>
          </fieldset>

          {/* Post Visibility */}
          <fieldset>
            <legend className="mb-3 block text-sm font-bold text-slate-300">
              Post Visibility
            </legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {/* Public */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 hover:border-emerald-400 ${
                  visibility === "public"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-slate-900"
                }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={visibility === "public"}
                  onChange={(e) => setVisibility(e.target.value)}
                  required
                  className="h-4 w-4 cursor-pointer accent-emerald-400"
                />

                <div>
                  <p className="font-semibold">Public</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Visible to everyone
                  </p>
                </div>
              </label>

              {/* Registered Users Only */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 hover:border-emerald-400 ${
                  visibility === "registeredOnly"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-slate-900"
                }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  value="registeredOnly"
                  checked={visibility === "registeredOnly"}
                  onChange={(e) => setVisibility(e.target.value)}
                  required
                  className="h-4 w-4 cursor-pointer accent-emerald-400"
                />

                <div>
                  <p className="font-semibold">
                    Registered Users Only
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Visible only to logged-in users
                  </p>
                </div>
              </label>

            </div>
          </fieldset>

          {/* Item Image */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-300">
              Item Image
            </label>

            <label className="flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-emerald-400/40 bg-emerald-400/10 px-4 py-5 text-sm font-bold text-emerald-300 transition-all duration-200 hover:border-emerald-400 hover:bg-emerald-400/20">

              Upload Image

              <input
                type="file"
                accept="image/*"
                name="image"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setFileName(file ? file.name : "");
                }}
              />

            </label>

            {fileName && (
              <p className="mt-3 text-sm text-emerald-300">
                ✓ {fileName}
              </p>
            )}
          </div>

          

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-xl bg-emerald-400 px-4 py-3 font-black text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Adding Item..." : "Add Item"}
          </button>

          {/* Error Message */}
          {error && (
            <p className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-300">
              {success}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}
