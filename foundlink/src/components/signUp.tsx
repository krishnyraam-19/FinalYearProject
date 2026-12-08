
"use client";

import { useState } from "react";
import Link from "next/link";
import { UserRound, HandHeart, UserPlus } from "lucide-react";

export default function SignUpForm() {

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Common styling for input fields
  const inputClass =
    "block w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 font-medium text-white outline-none placeholder:text-slate-500 transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";

  // Common styling for labels
  const labelClass =
    "mb-2 block text-sm font-bold text-slate-300";

  // Common styling for role selection
  const roleClass =
    "flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-slate-900 px-4 py-4 transition-all duration-200 hover:border-emerald-400 has-[:checked]:border-emerald-400 has-[:checked]:bg-emerald-400/10";

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const fname = formData.get("fname")?.toString().trim();
    const lname = formData.get("lname")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const password = formData.get("password")?.toString();
    const role = formData.get("role")?.toString();

    // First name validation
    if (!fname || fname.length < 2) {
      setError("First name must be at least 2 characters.");
      return;
    }

    // Last name validation
    if (!lname || lname.length < 2) {
      setError("Last name must be at least 2 characters.");
      return;
    }

    // Email validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone number validation
    if (!phone || !/^0[0-9]{9}$/.test(phone)) {
      setError(
        "Phone number must start with 0 and contain exactly 10 digits."
      );
      return;
    }

    // Password validation
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Role validation
    if (role !== "user" && role !== "volunteer") {
      setError("Please select a valid role.");
      return;
    }

    setLoading(true);

    try {

      const res = await fetch("/api/signUp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fname,
          lname,
          email,
          phone,
          password,
          role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Sign up failed.");
        return;
      }

      setSuccess("User created successfully.");
      form.reset();

    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <form className="space-y-5 text-white" onSubmit={handleSubmit}>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-300">
          {success}
        </div>
      )}

      {/* First Name and Last Name */}
      <div className="grid gap-5 md:grid-cols-2">

        <div>

          <label htmlFor="fname" className={labelClass}>
            First Name
          </label>

          <input
            className={inputClass}
            type="text"
            name="fname"
            id="fname"
            placeholder="First name"
            required
          />

        </div>

        <div>

          <label htmlFor="lname" className={labelClass}>
            Last Name
          </label>

          <input
            className={inputClass}
            type="text"
            name="lname"
            id="lname"
            placeholder="Last name"
            required
          />

        </div>

      </div>

      {/* Email Address */}
      <div>

        <label htmlFor="email" className={labelClass}>
          Email Address
        </label>

        <input
          className={inputClass}
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          required
        />

      </div>

      {/* Phone Number */}
      <div>

        <label htmlFor="phone" className={labelClass}>
          Phone Number
        </label>

        <input
          className={inputClass}
          type="tel"
          name="phone"
          id="phone"
          placeholder="Enter your phone number"
          maxLength={10}
          required
        />

      </div>

      {/* Password */}
      <div>

        <label htmlFor="password" className={labelClass}>
          Password
        </label>

        <input
          className={inputClass}
          type="password"
          name="password"
          id="password"
          placeholder="Create a password"
          required
        />

      </div>

      {/* Role Selection */}
      <fieldset>

        <legend className={labelClass}>
          Register as
        </legend>

        <div className="grid gap-4 md:grid-cols-2">

          {/* User Role */}
          <label htmlFor="user" className={roleClass}>

            <input
              type="radio"
              name="role"
              id="user"
              value="user"
              className="h-4 w-4 shrink-0 accent-emerald-400"
              required
              defaultChecked
            />

            <div>

              <div className="flex items-center gap-2 font-bold text-emerald-400">

                <UserRound className="h-4 w-4" />

                User

              </div>

              <p className="mt-1 text-xs font-medium text-slate-400">
                I want to report lost items
              </p>

            </div>

          </label>

          {/* Volunteer Role */}
          <label htmlFor="volunteer" className={roleClass}>

            <input
              type="radio"
              name="role"
              id="volunteer"
              value="volunteer"
              className="h-4 w-4 shrink-0 accent-emerald-400"
            />

            <div>

              <div className="flex items-center gap-2 font-bold text-emerald-400">

                <HandHeart className="h-4 w-4" />

                Volunteer

              </div>

              <p className="mt-1 text-xs font-medium text-slate-400">
                I want to help find items
              </p>

            </div>

          </label>

        </div>

      </fieldset>

      {/* Sign Up Button */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 font-black text-slate-950 shadow-lg shadow-emerald-400/20 transition-all duration-200 hover:bg-emerald-300 hover:shadow-emerald-400/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >

        <UserPlus className="h-5 w-5" />

        {loading ? "Creating Account..." : "Sign Up"}

      </button>

      {/* Login Link */}
      <p className="text-center text-sm text-slate-400">

        Already have an account?{" "}

        <Link
          href="/logIn"
          className="font-bold text-emerald-400 transition hover:text-emerald-300 hover:underline"
        >
          Log In
        </Link>

      </p>

    </form>
  );
}
