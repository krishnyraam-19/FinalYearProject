

"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function ProfileManagement() {
  const { status, update } = useSession();

  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Common input styling
  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 font-medium text-white outline-none placeholder:text-slate-500 transition-all duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";

  // Common label styling
  const labelClass =
    "mb-2 block text-sm font-bold text-slate-300";

  // Common button styling
  const buttonClass =
    "w-full cursor-pointer rounded-xl bg-emerald-400 px-4 py-3 font-black text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

  // Common error styling
  const errorClass =
    "rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300";

  // Common success styling
  const successClass =
    "rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-300";

  // Fetch existing user details
  useEffect(() => {
    if (status !== "authenticated") return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setLoadError("");

        const res = await fetch("/api/profile", {
          cache: "no-store",
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.message || "Failed to load profile."
          );
        }

        setFname(data.fname || "");
        setLname(data.lname || "");
        setEmail(data.email || "");
        setPhone(data.phone || "");
        setRole(data.role || "");

      } catch (err: any) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [status]);

  // Update personal information
  const handleProfileUpdate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (fname.trim().length < 2) {
      setError("First name must be at least 2 characters.");
      return;
    }

    if (lname.trim().length < 2) {
      setError("Last name must be at least 2 characters.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^0[0-9]{9}$/.test(phone.trim())) {
      setError(
        "Phone number must start with 0 and contain exactly 10 digits."
      );
      return;
    }

    try {
      setSaving(true);

      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fname: fname.trim(),
          lname: lname.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Profile update failed."
        );
      }

      setFname(data.fname);
      setLname(data.lname);
      setEmail(data.email);
      setPhone(data.phone);

      setSuccess("Profile updated successfully.");

      // Refresh NextAuth session
      await update().catch(() => null);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Change account password
  const handlePasswordChange = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError(
        "New password must be at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "New password must be different from your current password."
      );
      return;
    }

    try {
      setChangingPassword(true);

      const res = await fetch("/api/profile/changePwd", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Password change failed."
        );
      }

      setPasswordSuccess("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (err: any) {
      setPasswordError(err.message);
    } finally {
      setChangingPassword(false);
    }
  };

  // Session loading
  if (status === "loading") {
    return (
      <div className="min-h-screen bg-slate-950 py-20 text-center text-slate-300">
        Loading session...
      </div>
    );
  }

  // Authentication check
  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 py-20 text-center text-white">

        <p>Please log in to manage your profile.</p>

        <a
          href="/logIn"
          className="mt-4 inline-block rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
        >
          Log In
        </a>

      </div>
    );
  }

  // Profile loading
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 py-20 text-center text-slate-300">
        Loading profile...
      </div>
    );
  }

  // Profile loading error
  if (loadError) {
    return (
      <div className="min-h-screen bg-slate-950 py-20 text-center text-red-400">
        {loadError}
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-16 text-white">

      <div className="mx-auto max-w-3xl">

        {/* Page Heading */}
        <div className="mb-8 text-center">

          <h1 className="text-4xl font-black text-white">
            My Profile
          </h1>

          <p className="mt-3 text-slate-300">
            Manage your personal information and account security.
          </p>

        </div>

        {/* Main Profile Container */}
        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">

          {/* Profile Header */}
          <div className="mb-8 flex items-center gap-5 border-b border-white/10 pb-6">

            {/* Profile Avatar */}
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-3xl font-black uppercase text-emerald-300">

              {fname.charAt(0)}
              {lname.charAt(0)}

            </div>

            {/* Profile Details */}
            <div className="min-w-0">

              <h2 className="text-2xl font-black text-white">
                {fname} {lname}
              </h2>

              <p className="break-all text-sm text-slate-400">
                {email}
              </p>

              <span className="mt-2 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold capitalize text-emerald-300">
                {role}
              </span>

            </div>
          </div>

          {/* Personal Information Heading */}
          <div className="mb-6">

            <h2 className="text-xl font-black text-white">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              View and update your personal details.
            </p>

          </div>

          {/* Profile Update Form */}
          <form
            onSubmit={handleProfileUpdate}
            className="space-y-5"
          >

            {/* First Name and Last Name */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* First Name */}
              <div>

                <label
                  htmlFor="fname"
                  className={labelClass}
                >
                  First Name
                </label>

                <input
                  id="fname"
                  type="text"
                  value={fname}
                  onChange={(e) => setFname(e.target.value)}
                  placeholder="First name"
                  className={inputClass}
                  required
                />

              </div>

              {/* Last Name */}
              <div>

                <label
                  htmlFor="lname"
                  className={labelClass}
                >
                  Last Name
                </label>

                <input
                  id="lname"
                  type="text"
                  value={lname}
                  onChange={(e) => setLname(e.target.value)}
                  placeholder="Last name"
                  className={inputClass}
                  required
                />

              </div>

            </div>

            {/* Email Address */}
            <div>

              <label
                htmlFor="email"
                className={labelClass}
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={inputClass}
                required
              />

            </div>

            {/* Phone Number */}
            <div>

              <label
                htmlFor="phone"
                className={labelClass}
              >
                Phone Number
              </label>

              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={10}
                placeholder="0771234567"
                className={inputClass}
                required
              />

            </div>

            {/* Read-only Account Role */}
            <div>

              <label
                htmlFor="role"
                className={labelClass}
              >
                Account Role
              </label>

              <input
                id="role"
                type="text"
                value={
                  role === "user"
                    ? "User"
                    : role === "volunteer"
                      ? "Volunteer"
                      : role === "admin"
                        ? "Administrator"
                        : role
                }
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-white/10 bg-slate-800 px-4 py-3 font-medium text-slate-400 outline-none"
              />

              <p className="mt-2 text-xs text-slate-400">
                Your registered account role cannot be changed.
              </p>

            </div>

            {/* Save Profile Button */}
            <button
              type="submit"
              disabled={saving}
              className={buttonClass}
            >
              {saving
                ? "Saving Changes..."
                : "Save Profile Changes"}
            </button>

            {/* Profile Error Message */}
            {error && (
              <div className={errorClass}>
                {error}
              </div>
            )}

            {/* Profile Success Message */}
            {success && (
              <div className={successClass}>
                {success}
              </div>
            )}

          </form>

          {/* Account Security Section */}
          <div className="mt-10 border-t border-white/10 pt-8">

            <h2 className="text-xl font-black text-white">
              Account Security
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Manage your account password.
            </p>

            {/* Show / Hide Password Form */}
            <button
              type="button"
              onClick={() =>
                setShowPasswordForm(!showPasswordForm)
              }
              className={`mt-5 w-full cursor-pointer rounded-xl border px-4 py-3 font-bold transition-all duration-200 ${
                showPasswordForm
                  ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                  : "border-white/10 bg-slate-900 text-slate-300 hover:border-emerald-400 hover:bg-emerald-400/10 hover:text-emerald-300"
              }`}
            >
              {showPasswordForm
                ? "Cancel Password Change"
                : "Change Password"}
            </button>

            {/* Password Change Form */}
            {showPasswordForm && (

              <form
                onSubmit={handlePasswordChange}
                className="mt-6 space-y-5"
              >

                {/* Current Password */}
                <div>

                  <label
                    htmlFor="currentPassword"
                    className={labelClass}
                  >
                    Current Password
                  </label>

                  <input
                    id="currentPassword"
                    type="password"
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(e) =>
                      setCurrentPassword(e.target.value)
                    }
                    placeholder="Enter current password"
                    className={inputClass}
                    required
                  />

                </div>

                {/* New Password */}
                <div>

                  <label
                    htmlFor="newPassword"
                    className={labelClass}
                  >
                    New Password
                  </label>

                  <input
                    id="newPassword"
                    type="password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="Enter new password"
                    className={inputClass}
                    required
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Password must contain at least 6 characters.
                  </p>

                </div>

                {/* Confirm New Password */}
                <div>

                  <label
                    htmlFor="confirmPassword"
                    className={labelClass}
                  >
                    Confirm New Password
                  </label>

                  <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="Confirm new password"
                    className={inputClass}
                    required
                  />

                </div>

                {/* Update Password Button */}
                <button
                  type="submit"
                  disabled={changingPassword}
                  className={buttonClass}
                >
                  {changingPassword
                    ? "Updating Password..."
                    : "Update Password"}
                </button>

                {/* Password Error Message */}
                {passwordError && (
                  <div className={errorClass}>
                    {passwordError}
                  </div>
                )}

                {/* Password Success Message */}
                {passwordSuccess && (
                  <div className={successClass}>
                    {passwordSuccess}
                  </div>
                )}

              </form>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}
