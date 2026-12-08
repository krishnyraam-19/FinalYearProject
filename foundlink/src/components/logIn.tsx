
"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, LockKeyhole, LogIn } from "lucide-react";

export default function SignInForm() {

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // Common input styling
  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-900 py-3 pl-11 pr-4 font-medium text-white outline-none placeholder:text-slate-500 transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";

  // Common label styling
  const labelClass =
    "mb-2 block text-sm font-bold text-slate-300";

  // Handle login
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {

      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl: "/",
      });

      if (!res || !res.ok || res.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/");
      router.refresh();

    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <form onSubmit={handleSubmit} className="space-y-5 text-white">

      {/* Email Address */}
      <div>

        <label htmlFor="email" className={labelClass}>
          Email Address
        </label>

        <div className="relative">

          <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className={inputClass}
            required
          />

        </div>

      </div>

      {/* Password */}
      <div>

        <label htmlFor="password" className={labelClass}>
          Password
        </label>

        <div className="relative">

          <LockKeyhole className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />

          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            className={inputClass}
            required
          />

        </div>

      </div>

      {/* Error Message */}
      {error && (

        <div className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
          {error}
        </div>

      )}

      {/* Login Button */}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 font-black text-slate-950 shadow-lg shadow-emerald-400/20 transition-all duration-200 hover:bg-emerald-300 hover:shadow-emerald-400/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >

        <LogIn className="h-5 w-5" />

        {loading ? "Logging In..." : "Log In"}

      </button>

      {/* Sign Up Link */}
      <p className="text-center text-sm text-slate-400">

        Don't have an account?{" "}

        <Link
          href="/signUp"
          className="font-bold text-emerald-400 transition hover:text-emerald-300 hover:underline"
        >
          Sign Up
        </Link>

      </p>

    </form>
  );
}
