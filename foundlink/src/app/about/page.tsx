
import Link from "next/link";

import {
  Target,
  ShieldCheck,
  Users,
  ClipboardCheck,
  PackagePlus,
  MessagesSquare,
  Search,
  HandHeart,
  UserPlus,
  LogIn,
  LucideIcon,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-16 text-white">

      <div className="mx-auto max-w-6xl">

        {/* Introduction */}
        <div className="text-center">

          <p className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-400">
            About FoundLink LK
          </p>

          <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            Helping people recover lost items{" "}
            <span className="text-emerald-400">
              safely.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            FoundLink LK is a lost and found management system
            designed to help users report lost items, view approved
            item posts, and connect with the right person through
            a secure process.
          </p>

        </div>

        {/* Mission, System and Community */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <Card
            icon={Target}
            title="Our Mission"
            text="To make lost item recovery easier, faster, and safer."
          />

          <Card
            icon={ShieldCheck}
            title="Our System"
            text="Admin-approved item posting with proper tracking and secure communication."
          />

          <Card
            icon={Users}
            title="Our Community"
            text="Connecting users, volunteers and administrators to help recover lost belongings."
          />

        </div>

        {/* System Features */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">

          <h2 className="text-3xl font-black text-emerald-400">
            Why FoundLink LK?
          </h2>

          <p className="mt-3 text-slate-400">
            A simple and secure platform for managing lost and found items.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <Point
              icon={ClipboardCheck}
              text="View approved lost and found item posts."
            />

            <Point
              icon={PackagePlus}
              text="Submit lost or found items easily."
            />

            <Point
              icon={ShieldCheck}
              text="Admin approval process for safer publishing."
            />

            <Point
              icon={MessagesSquare}
              text="Contact request workflow to protect user details."
            />

            <Point
              icon={Search}
              text="Search and filter lost and found items conveniently."
            />

            <Point
              icon={HandHeart}
              text="Community-driven lost item recovery."
            />

          </div>

        </div>

        {/* Call to Action */}
        <div className="mt-12 rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-8 text-center">

          <h2 className="text-3xl font-black">
            Be part of our{" "}
            <span className="text-emerald-400">
              community.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Whether you have lost something or found an item,
            FoundLink LK helps reconnect belongings with their
            rightful owners.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">

            <Link
              href="/signUp"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95"
            >
              <UserPlus className="h-5 w-5" />
              Join Our Community
            </Link>

            <Link
              href="/logIn"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400 px-6 py-3 font-bold text-emerald-400 transition-all duration-200 hover:bg-emerald-400/10 active:scale-95"
            >
              <LogIn className="h-5 w-5" />
              Log In
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}


// Reusable Card Component
function Card({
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

      <h3 className="text-xl font-black text-white">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-400">
        {text}
      </p>

    </div>
  );
}


// Reusable Point Component
function Point({
  icon: Icon,
  text,
}: {
  icon: LucideIcon;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-slate-900 p-4 transition-all duration-200 hover:border-emerald-400/30 hover:bg-emerald-400/5">

      <Icon className="h-5 w-5 shrink-0 text-emerald-400" />

      <p className="text-sm font-medium text-slate-300">
        {text}
      </p>

    </div>
  );
}
