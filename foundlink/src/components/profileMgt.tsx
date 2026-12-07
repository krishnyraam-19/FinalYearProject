
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function ProfileManagement() {
  const { data: session, status, update } = useSession();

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

  const inputClass =
    "block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-400/20";

  const buttonClass =
    "w-full cursor-pointer rounded-xl bg-emerald-400 px-4 py-3 font-black text-slate-950 shadow-lg shadow-emerald-400/20 transition-all duration-200 hover:bg-emerald-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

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
}