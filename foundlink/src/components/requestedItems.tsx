
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import {
  MessagesSquare,
  Clock,
  CircleCheck,
  PackageSearch,
  MapPin,
  UserRound,
  Mail,
  Phone,
  ArrowRight,
  MousePointerClick,
  X,
} from "lucide-react";

export default function MyContactRequests() {

  const { data: session } = useSession();
  const role = (session?.user as any)?.role;
  

  const [requests, setRequests] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  const [approving, setApproving] = useState("");

  // Store the selected request category
  const [selectedStatus, setSelectedStatus] = useState("");

  // Filter requests by status
  const pendingRequests = requests.filter(
    (req) => req.status === "PENDING"
  );

  const approvedRequests = requests.filter(
    (req) => req.status === "APPROVED"
  );

  const filteredRequests = requests.filter(
    (req) => req.status === selectedStatus
  );

  // Common card styling
  const cardClass =
    "flex w-full cursor-pointer flex-col items-center rounded-2xl border p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]";

  const detailClass =
    "flex items-center gap-3 text-sm text-slate-300";

  // Retrieve contact requests
  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/contactRequest/view");

      if (!res.ok) {
        throw new Error("Failed to load requests.");
      }

      const data = await res.json();

console.log("Contact Requests:", data.requests);

setRequests(data.requests);

      setRequests(data.requests);
      setError("");

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load requests and refresh every 5 seconds
  useEffect(() => {
    fetchRequests();

    const interval = setInterval(fetchRequests, 5000);

    return () => clearInterval(interval);
  }, []);

  // Approve contact request
  const handleApproveRequest = async (requestId: string) => {

    setError("");
    setSuccess("");
    setApproving(requestId);

    try {
      const response = await fetch(
        `/api/contactRequest/approve/${requestId}`,
        {
          method: "PUT",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Approval failed.");
      }

      setSuccess("Request approved successfully.");

      // Retrieve updated requests
      await fetchRequests();

    } catch (err: any) {
      setError(err.message);
    } finally {
      setApproving("");
    }
  };

  return (

    <section className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* Page Heading */}
        <div className="mb-10 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">

            <MessagesSquare className="h-8 w-8 text-emerald-400" />

          </div>

          <h1 className="text-3xl font-black md:text-4xl">
            Contact{" "}
            <span className="text-emerald-400">
              Requests
            </span>
          </h1>

          <p className="mt-3 text-slate-400">
            View and manage your contact requests.
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-300">
            {success}
          </div>
        )}

        {/* Loading Message */}
        {loading ? (

          <p className="py-10 text-center text-emerald-400">
            Loading contact requests...
          </p>

        ) : (

          <>

            {/* Summary Cards */}
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

              {/* Pending Requests Card */}
              <button
                type="button"
                onClick={() => setSelectedStatus("PENDING")}
                aria-pressed={selectedStatus === "PENDING"}
                className={`${cardClass} ${
                  selectedStatus === "PENDING"
                    ? "border-yellow-400 bg-yellow-400/10"
                    : "border-white/10 bg-white/5 hover:border-yellow-400/50"
                }`}
              >

                <div className="mb-4 rounded-2xl bg-yellow-400/10 p-4">

                  <Clock className="h-9 w-9 text-yellow-400" />

                </div>

                <h2 className="text-5xl font-black text-yellow-400">
                  {pendingRequests.length}
                </h2>

                <h3 className="mt-3 text-xl font-bold">
                  Pending Requests
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Waiting for administrator approval
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-yellow-400">

                  View Requests

                  <ArrowRight className="h-4 w-4" />

                </div>

              </button>

              {/* Approved Requests Card */}
              <button
                type="button"
                onClick={() => setSelectedStatus("APPROVED")}
                aria-pressed={selectedStatus === "APPROVED"}
                className={`${cardClass} ${
                  selectedStatus === "APPROVED"
                    ? "border-emerald-400 bg-emerald-400/10"
                    : "border-white/10 bg-white/5 hover:border-emerald-400/50"
                }`}
              >

                <div className="mb-4 rounded-2xl bg-emerald-400/10 p-4">

                  <CircleCheck className="h-9 w-9 text-emerald-400" />

                </div>

                <h2 className="text-5xl font-black text-emerald-400">
                  {approvedRequests.length}
                </h2>

                <h3 className="mt-3 text-xl font-bold">
                  Approved Requests
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Successfully approved contact requests
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-400">

                  View Requests

                  <ArrowRight className="h-4 w-4" />

                </div>

              </button>

            </div>

            {/* Before Selecting a Card */}
            {selectedStatus === "" && (

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">

                <MousePointerClick className="mx-auto mb-3 h-8 w-8 text-slate-500" />

                <p className="text-slate-400">
                  Select a category above to view contact requests.
                </p>

              </div>

            )}

            {/* Display Selected Requests */}
            {selectedStatus !== "" && (

              <div className="mt-12">

                {/* Selected Category Heading */}
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">

                  <h2
                    className={`text-2xl font-black ${
                      selectedStatus === "PENDING"
                        ? "text-yellow-400"
                        : "text-emerald-400"
                    }`}
                  >

                    {selectedStatus === "PENDING"
                      ? "Pending Requests"
                      : "Approved Requests"}

                    {" "}({filteredRequests.length})

                  </h2>

                  <button
                    onClick={() => setSelectedStatus("")}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-400 transition hover:border-emerald-400 hover:text-white"
                  >

                    <X className="h-4 w-4" />

                    Close

                  </button>

                </div>

                {/* Empty Category */}
                {filteredRequests.length === 0 ? (

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-slate-400">

                    No {selectedStatus.toLowerCase()} requests found.

                  </div>

                ) : (

                  <div className="grid gap-6 lg:grid-cols-2">

                    {filteredRequests.map((req) => (

                      <div
                        key={req._id}
                        className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-200 hover:border-emerald-400/40"
                      >

                        {/* Item Title */}
                        <div className="flex items-center gap-3">

                          <PackageSearch className="h-7 w-7 shrink-0 text-emerald-400" />

                          <h3 className="break-words text-xl font-black">
                            {req.item?.title}
                          </h3>

                        </div>

                        {/* Item Location */}
                        <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">

                          <MapPin className="h-4 w-4 text-emerald-400" />

                          {req.item?.city}

                        </p>

                        {/* Pending Status */}
                        {req.status === "PENDING" && (

                          <div className="mt-4 flex items-center gap-2 rounded-xl border border-yellow-400/20 bg-yellow-400/10 p-3 text-sm text-yellow-300">

                            <Clock className="h-4 w-4" />

                            Waiting for admin approval

                          </div>

                        )}

                        {/* Requester Details - Admin Only */}
                        {req.status === "PENDING" &&
                          role === "admin" && (

                          <div className="mt-5 rounded-xl border border-white/10 bg-slate-900 p-5">

                            <h4 className="mb-4 font-bold text-emerald-400">
                              Requester Details
                            </h4>

                            <div className="space-y-3">

                              <p className={detailClass}>

                                <UserRound className="h-4 w-4 shrink-0 text-slate-500" />

                                {req.requestedBy?.fname}{" "}
                                {req.requestedBy?.lname}

                              </p>

                              <p className={detailClass}>

                                <Mail className="h-4 w-4 shrink-0 text-slate-500" />

                                <span className="break-all">
                                  {req.requestedBy?.email}
                                </span>

                              </p>

                              <p className={detailClass}>

                                <Phone className="h-4 w-4 shrink-0 text-slate-500" />

                                {req.requestedBy?.phone}

                              </p>

                            </div>

                          </div>

                        )}

                        {/* Approved Request Details */}
                        {req.status === "APPROVED" && (

                          <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">

                            <h4 className="mb-4 flex items-center gap-2 font-bold text-emerald-400">

                              <CircleCheck className="h-5 w-5" />

                              Lost Owner Details

                            </h4>

                            <div className="space-y-3">

                              <p className={detailClass}>

                                <UserRound className="h-4 w-4 shrink-0 text-slate-500" />

                                {req.lostOwner?.fname}{" "}
                                {req.lostOwner?.lname}

                              </p>

                              <p className={detailClass}>

                                <Mail className="h-4 w-4 shrink-0 text-slate-500" />

                                <span className="break-all">
                                  {req.lostOwner?.email}
                                </span>

                              </p>

                              <p className={detailClass}>

                                <Phone className="h-4 w-4 shrink-0 text-slate-500" />

                                {req.lostOwner?.phone}

                              </p>

                            </div>

                          </div>

                        )}

                        {/* Admin Approval Button */}
                        {role === "admin" &&
                          req.status === "PENDING" && (

                          <div className="mt-auto pt-5">

                            <button
                              onClick={() =>
                                handleApproveRequest(req._id)
                              }
                              disabled={approving !== ""}
                              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                            >

                              <CircleCheck className="h-5 w-5" />

                              {approving === req._id
                                ? "Approving..."
                                : "Approve Request"}

                            </button>

                          </div>

                        )}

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
