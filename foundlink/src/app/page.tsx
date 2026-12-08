
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  PackageSearch,
  PackageCheck,
  PackagePlus,
  ShieldCheck,
  MessagesSquare,
  CircleCheck,
  Star,
  Users,
  Search,
  ChartNoAxesCombined,
  LucideIcon,
} from "lucide-react";

type DashboardData = {
  cards: {
    totalLost: number;
    totalFound: number;
    pendingPosts: number;
    approvedPosts: number;
    rejectedPosts: number;
    totalResolved: number;
    totalVolunteer: number;
    totalClaimants: number;
  };

  statusData: {
    name: string;
    value: number;
  }[];

  monthlyData: {
    month: string;
    lost: number;
    found: number;
  }[];
};

export default function Home() {

  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);

  const [error, setError] = useState("");

  // Retrieve dashboard statistics
  useEffect(() => {

    async function getDashboardData() {

      try {

        const res = await fetch("/api/adminDash");

        if (!res.ok) {
          throw new Error("Failed to load statistics.");
        }

        const data: DashboardData = await res.json();

        setDashboardData(data);

      } catch {
        setError("System statistics are currently unavailable.");
      }
    }

    getDashboardData();

  }, []);

  return (

    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">

      {/* HERO SECTION */}
      <section className="px-6 py-20 md:px-10">

        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          {/* Introduction */}
          <div>

            <p className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-400">
              Lost & Found Management System
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">

              Find lost items.

              <span className="block text-emerald-400">
                Return them safely.
              </span>

            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Report lost items, search found items, request contact
              and reconnect belongings with their rightful owners.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/viewItem"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95"
              >

                <Search className="h-5 w-5" />

                View Lost Items

              </Link>

              <Link
                href="/addItem"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400 px-6 py-3 font-bold text-emerald-400 transition-all duration-200 hover:bg-emerald-400/10 active:scale-95"
              >

                <PackagePlus className="h-5 w-5" />

                Report Item

              </Link>

            </div>

          </div>

          {/* SYSTEM OVERVIEW */}
          <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8">

            <div className="mb-6 flex items-center gap-3">

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3">

                <ChartNoAxesCombined className="h-6 w-6 text-emerald-400" />

              </div>

              <div>

                <h2 className="text-2xl font-black">
                  System Overview
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  FoundLink LK statistics
                </p>

              </div>

            </div>

            {error ? (

              <p className="py-12 text-center text-red-300">
                {error}
              </p>

            ) : !dashboardData ? (

              <p className="py-12 text-center text-emerald-400">
                Loading statistics...
              </p>

            ) : (

              <div className="grid grid-cols-2 gap-4">

                <Card
                  icon={PackageSearch}
                  title={dashboardData.cards.totalLost}
                  subtitle="Total Lost Items"
                />

                <Card
                  icon={PackageCheck}
                  title={dashboardData.cards.totalFound}
                  subtitle="Total Found Items"
                />

                <Card
                  icon={CircleCheck}
                  title={dashboardData.cards.totalResolved}
                  subtitle="Resolved Items"
                />

                <Card
                  icon={Users}
                  title={
                    dashboardData.cards.totalVolunteer +
                    dashboardData.cards.totalClaimants
                  }
                  subtitle="Registered Users"
                />

              </div>

            )}

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="border-t border-white/10 bg-slate-950/30 px-6 py-16 md:px-10">

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-10 text-center">

            <h2 className="text-3xl font-black md:text-4xl">

              System{" "}

              <span className="text-emerald-400">
                Features
              </span>

            </h2>

            <p className="mt-3 text-slate-400">
              Everything you need for a safer lost and found experience.
            </p>

          </div>

          {/* Feature Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <Feature
              icon={PackageSearch}
              title="Lost Items"
              text="Report and search lost items to reconnect belongings with their rightful owners."
            />

            <Feature
              icon={PackageCheck}
              title="Found Items"
              text="View found items submitted by volunteers and help return them safely."
            />

            <Feature
              icon={ShieldCheck}
              title="Admin Approval"
              text="Administrators review and approve item posts before publishing."
            />

            <Feature
              icon={MessagesSquare}
              title="Contact Requests"
              text="Connect with other users through a secure contact request process."
            />

            <Feature
              icon={CircleCheck}
              title="Resolved Items"
              text="Track successfully recovered items and completed recovery requests."
            />

            <Feature
              icon={Star}
              title="Ratings & Feedback"
              text="Share your experience by providing ratings and feedback."
            />

          </div>

        </div>

      </section>

    </main>
  );
}


// Reusable Statistics Card
function Card({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: LucideIcon;
  title: number;
  subtitle: string;
}) {

  return (

    <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-emerald-400/5">

      <Icon className="mx-auto mb-3 h-7 w-7 text-emerald-400" />

      <h3 className="text-3xl font-black text-emerald-400 md:text-4xl">
        {title}
      </h3>

      <p className="mt-2 text-sm font-medium text-slate-400">
        {subtitle}
      </p>

    </div>

  );
}


// Reusable Feature Card
function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {

  return (

    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-emerald-400/5 hover:shadow-lg">

      <div className="mb-5 inline-flex rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3">

        <Icon className="h-7 w-7 text-emerald-400" />

      </div>

      <h3 className="mb-3 text-xl font-black text-white">
        {title}
      </h3>

      <p className="leading-7 text-slate-400">
        {text}
      </p>

    </div>

  );
}
