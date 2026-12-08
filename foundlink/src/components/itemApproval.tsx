
"use client";

import { useEffect, useState } from "react";

import {
  ClipboardCheck,
  CircleCheck,
  PackageSearch,
  PackageCheck,
  MapPin,
  Tag,
  Mail,
  ArrowRight,
  MousePointerClick,
  X,
} from "lucide-react";

export default function ItemApproval() {

  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState("");

  // Selected item category
  const [selectedType, setSelectedType] = useState("");

  // Separate lost and found items
  const lostItems = items.filter(
    (it) => it.type === "lost"
  );

  const foundItems = items.filter(
    (it) => it.type === "found"
  );

  // Items belonging to the selected category
  const filteredItems = items.filter(
    (it) => it.type === selectedType
  );

  // Common summary card styling
  const cardClass =
    "flex w-full cursor-pointer flex-col items-center rounded-2xl border p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]";

  // Approve an item
  const handleApprove = async (id: string) => {

    setError("");
    setSuccess("");
    setApproving(id);

    try {

      const res = await fetch(
        `/api/adminPendingApproval/${id}`,
        {
          method: "PATCH",
        }
      );

      const data = await res.json();

      if (res.ok) {

        setSuccess("Item approved successfully.");

        setItems((prev) =>
          prev.filter((it) => it._id !== id)
        );

      } else {

        setError(data.message || "Approval failed.");

      }

    } catch {

      setError("Unable to approve the item.");

    } finally {

      setApproving("");

    }
  };

  // Retrieve pending items
  useEffect(() => {

    fetch("/api/adminPendingItemView", {
      method: "GET",
    })
      .then(async (r) => {

        if (!r.ok) {
          throw new Error("Failed to retrieve pending items.");
        }

        return r.json();

      })
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

  }, []);

  return (

    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">

            <ClipboardCheck className="h-8 w-8 text-emerald-400" />

          </div>

          <h1 className="text-3xl font-black md:text-4xl">

            Pending{" "}

            <span className="text-emerald-400">
              Item Approvals
            </span>

          </h1>

          <p className="mt-3 text-slate-400">
            Review and approve submitted lost and found items.
          </p>

        </div>

        {/* Error Message */}
        {error && (

          <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm font-bold text-red-300">

            {error}

          </div>

        )}

        {/* Success Message */}
        {success && (

          <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm font-bold text-emerald-300">

            <CircleCheck className="h-5 w-5" />

            {success}

          </div>

        )}

        {loading ? (

          <p className="py-10 text-center text-emerald-400">
            Loading pending submissions...
          </p>

        ) : (

          <>

            {/* Summary Cards */}
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

              {/* Lost Items Card */}
              <button
                type="button"
                onClick={() => setSelectedType("lost")}
                aria-pressed={selectedType === "lost"}
                className={`${cardClass} ${
                  selectedType === "lost"
                    ? "border-yellow-400 bg-yellow-400/10"
                    : "border-white/10 bg-white/5 hover:border-yellow-400/50"
                }`}
              >

                <div className="mb-4 rounded-2xl bg-yellow-400/10 p-4">

                  <PackageSearch className="h-9 w-9 text-yellow-400" />

                </div>

                <h2 className="text-5xl font-black text-yellow-400">

                  {lostItems.length}

                </h2>

                <h3 className="mt-3 text-xl font-bold">
                  Lost Items
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Lost items waiting for approval
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-yellow-400">

                  View Items

                  <ArrowRight className="h-4 w-4" />

                </div>

              </button>

              {/* Found Items Card */}
              <button
                type="button"
                onClick={() => setSelectedType("found")}
                aria-pressed={selectedType === "found"}
                className={`${cardClass} ${
                  selectedType === "found"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-white/5 hover:border-emerald-400/50"
                }`}
              >

                <div className="mb-4 rounded-2xl bg-emerald-400/10 p-4">

                  <PackageCheck className="h-9 w-9 text-emerald-400" />

                </div>

                <h2 className="text-5xl font-black text-emerald-400">

                  {foundItems.length}

                </h2>

                <h3 className="mt-3 text-xl font-bold">
                  Found Items
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Found items waiting for approval
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-400">

                  View Items

                  <ArrowRight className="h-4 w-4" />

                </div>

              </button>

            </div>

            {/* Before Selecting a Category */}
            {selectedType === "" && (

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">

                <MousePointerClick className="mx-auto mb-3 h-8 w-8 text-slate-500" />

                <p className="text-slate-400">
                  Select a category above to view pending items.
                </p>

              </div>

            )}

            {/* Display Selected Items */}
            {selectedType !== "" && (

              <div className="mt-12">

                {/* Selected Category Heading */}
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">

                  <h2
                    className={`text-2xl font-black ${
                      selectedType === "lost"
                        ? "text-yellow-400"
                        : "text-emerald-400"
                    }`}
                  >

                    {selectedType === "lost"
                      ? "Pending Lost Items"
                      : "Pending Found Items"}

                    {" "}({filteredItems.length})

                  </h2>

                  <button
                    onClick={() => setSelectedType("")}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-400 transition hover:border-emerald-400 hover:text-white"
                  >

                    <X className="h-4 w-4" />

                    Close

                  </button>

                </div>

                {/* No Items Available */}
                {filteredItems.length === 0 ? (

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">

                    <PackageSearch className="mx-auto mb-4 h-10 w-10 text-slate-500" />

                    <p className="text-slate-400">

                      No pending {selectedType} items found.

                    </p>

                  </div>

                ) : (

                  <div className="space-y-5">

                    {filteredItems.map((it) => (

                      <div
                        key={it._id}
                        className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg transition-all duration-200 hover:border-emerald-400/40 md:flex-row md:items-center"
                      >

                        {/* Item Image */}
                        <img
                          src={`/api/viewMyItem/${it._id.toString()}/image`}
                          alt={it.title}
                          className="h-48 w-full shrink-0 rounded-xl border border-white/10 bg-slate-900 object-cover md:h-40 md:w-40"
                        />

                        {/* Item Details */}
                        <div className="min-w-0 flex-1">

                          {/* Title and Type */}
                          <div className="mb-3 flex flex-wrap items-center gap-3">

                            <h2 className="break-words text-xl font-black text-white">

                              {it.title}

                            </h2>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                                it.type === "lost"
                                  ? "border border-yellow-400/20 bg-yellow-400/10 text-yellow-400"
                                  : "border border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                              }`}
                            >

                              {it.type} Item

                            </span>

                          </div>

                          {/* City and Category */}
                          <div className="mb-3 flex flex-wrap gap-5 text-sm text-slate-400">

                            <p className="flex items-center gap-2">

                              <MapPin className="h-4 w-4 text-emerald-400" />

                              {it.city}

                            </p>

                            <p className="flex items-center gap-2">

                              <Tag className="h-4 w-4 text-emerald-400" />

                              {it.category}

                            </p>

                          </div>

                          {/* Description */}
                          <p className="mb-4 break-words text-sm leading-relaxed text-slate-300">

                            {it.description}

                          </p>

                          {/* Posted By */}
                          <p className="flex items-center gap-2 break-all text-xs text-slate-400">

                            <Mail className="h-4 w-4 shrink-0 text-emerald-400" />

                            Posted by: {it.createdBy?.email}

                          </p>

                        </div>

                        {/* Approve Button */}
                        <button
                          onClick={() => handleApprove(it._id)}
                          disabled={approving !== ""}
                          className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                        >

                          <CircleCheck className="h-5 w-5" />

                          {approving === it._id
                            ? "Approving..."
                            : "Approve Item"}

                        </button>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            )}

          </>

        )}

      </div>

    </section>
  );
}
