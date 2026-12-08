"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

import {
  House,
  PackagePlus,
  Package,
  PackageSearch,
  Search,
  CircleCheck,
  MessagesSquare,
  Star,
  ClipboardCheck,
  UserCheck,
  ChartNoAxesCombined,
  Info,
  Mail,
  LogIn,
  LogOut,
  UserPlus,
  CircleUserRound,
  UsersRound,
} from "lucide-react";

export default function MainHeader() {
  const { data: session } = useSession();

  const pathname = usePathname();

  // Common icon styling
  const iconClass = "h-4 w-4 shrink-0";

  // Identify and highlight the selected tab
  const navClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(href + "/");

    return `inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 rounded-md border-b-2 transition-all duration-200 ${
      isActive
        ? "text-emerald-400 bg-emerald-400/10 border-emerald-400"
        : "text-white border-transparent hover:text-emerald-400 hover:bg-white/5"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/95 backdrop-blur">
      <nav className="flex items-center justify-between gap-4 px-6 py-5">
        {/* Website Logo */}
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-xl font-black text-white"
        >
          Found<span className="text-emerald-400">Link</span> LK
        </Link>

        {/* Navigation Links */}
        <div className="hidden flex-wrap items-center justify-center gap-1 text-sm font-bold text-white md:flex">
          {/* Home */}

          {/* User Navigation */}
          {session?.user?.role === "user" && (
            <>
              <Link href="/" className={navClass("/")}>
                <House className={iconClass} />
                Home
              </Link>
              <Link href="/addItem" className={navClass("/addItem")}>
                <PackagePlus className={iconClass} />
                Add Lost Item
              </Link>

              <Link href="/viewItem" className={navClass("/viewItem")}>
                <Package className={iconClass} />
                View My Items
              </Link>

              <Link href="/adminView" className={navClass("/adminView")}>
                <Search className={iconClass} />
                View All Items
              </Link>

              <Link
                href="/viewResolvedItem"
                className={navClass("/viewResolvedItem")}
              >
                <CircleCheck className={iconClass} />
                Resolved Items
              </Link>
            </>
          )}

          {/* Volunteer Navigation */}
          {session?.user?.role === "volunteer" && (
            <>
              <Link href="/" className={navClass("/")}>
                <House className={iconClass} />
                Home
              </Link>
              <Link
                href="/viewMyFoundItem"
                className={navClass("/viewMyFoundItem")}
              >
                <PackageSearch className={iconClass} />
                My Posts
              </Link>

              <Link href="/addFoundItem" className={navClass("/addFoundItem")}>
                <PackagePlus className={iconClass} />
                Report Found Item
              </Link>

              <Link href="/adminView" className={navClass("/adminView")}>
                <Search className={iconClass} />
                Browse Lost Items
              </Link>

              <Link
                href="/contactRequests"
                className={navClass("/contactRequests")}
              >
                <MessagesSquare className={iconClass} />
                Contact Requests
              </Link>

              <Link href="/viewRating" className={navClass("/viewRating")}>
                <Star className={iconClass} />
                My Badges
              </Link>
            </>
          )}

          {/* Admin Navigation */}
          {session?.user?.role === "admin" && (
            <>
              <Link href="/adminView" className={navClass("/adminView")}>
                <Package className={iconClass} />
                Browse Items
              </Link>

              <Link href="/approvePosts" className={navClass("/approvePosts")}>
                <ClipboardCheck className={iconClass} />
                Approve Posts
              </Link>

              <Link
                href="/contactRequests"
                className={navClass("/contactRequests")}
              >
                <UserCheck className={iconClass} />
                Approve Contact Requests
              </Link>

              <Link
                href="/adminAnalytics"
                className={navClass("/adminAnalytics")}
              >
                <ChartNoAxesCombined className={iconClass} />
                Analytical Summary
              </Link>

              <Link href="/adminUsers" className={navClass("/adminUsers")}>
                <UsersRound className={iconClass} />
                Manage Users
              </Link>
            </>
          )}

          {/* Guest Navigation */}
          {!session && (
            <>
              <Link href="/about" className={navClass("/about")}>
                <Info className={iconClass} />
                About Us
              </Link>

              <Link href="/contact" className={navClass("/contact")}>
                <Mail className={iconClass} />
                Contact Us
              </Link>
            </>
          )}
        </div>

        {/* Authentication Section */}
        <div className="flex shrink-0 items-center gap-3">
          {!session ? (
            <>
              {/* Login */}
              <Link href="/logIn" className={`font-bold ${navClass("/logIn")}`}>
                <LogIn className={iconClass} />
                Login
              </Link>

              {/* Sign Up */}
              <Link
                href="/signUp"
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-400 px-5 py-3 font-black text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95 ${
                  pathname === "/signUp"
                    ? "ring-2 ring-emerald-400 ring-offset-4 ring-offset-slate-950"
                    : ""
                }`}
              >
                <UserPlus className={iconClass} />
                Sign Up
              </Link>
            </>
          ) : (
            <>
              {/* User Profile */}
              <Link
                href="/profile"
                title="Manage your profile"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all duration-200 hover:bg-emerald-400/10 hover:text-emerald-300 ${
                  pathname === "/profile" || pathname.startsWith("/profile/")
                    ? "bg-emerald-400/10 text-emerald-400"
                    : "text-white"
                }`}
              >
                <CircleUserRound className="h-4 w-4 shrink-0" />

                <span className="max-w-[80px] truncate">
                  {session.user?.name}
                </span>
              </Link>

              {/* Log Out */}
              <button
                onClick={() => signOut({ callbackUrl: "/logIn" })}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-400 px-3 py-2 text-xs font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                Log Out
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
