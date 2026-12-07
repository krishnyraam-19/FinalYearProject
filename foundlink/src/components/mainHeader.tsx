
"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function MainHeader() {
  const { data: session } = useSession();

  const pathname = usePathname();

  // Identify and highlight the selected tab
  const navClass = (href: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(href + "/");

    return `px-3 py-2 rounded-md border-b-2 transition-all duration-200 ${
      isActive
        ? "text-emerald-400 bg-emerald-400/10 border-emerald-400"
        : "text-white border-transparent hover:text-emerald-400 hover:bg-white/5"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/95 backdrop-blur">
      <nav className="flex items-center justify-between px-10 py-5">

        {/* Website Logo */}
        <Link href="/" className="text-3xl font-black text-white">
          Found<span className="text-emerald-400">Link</span> LK
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-2 text-sm font-bold text-white md:flex">

          <Link href="/" className={navClass("/")}>
            Home
          </Link>

          {/* User Navigation */}
          {session?.user?.role === "user" && (
            <>
              <Link href="/addItem" className={navClass("/addItem")}>
                Add Lost Item
              </Link>

              <Link href="/viewItem" className={navClass("/viewItem")}>
                View My Items
              </Link>

              <Link href="/adminView" className={navClass("/adminView")}>
                View All Items
              </Link>

              <Link
                href="/viewResolvedItem"
                className={navClass("/viewResolvedItem")}
              >
                Resolved Items
              </Link>
            </>
          )}

          {/* Volunteer Navigation */}
          {session?.user?.role === "volunteer" && (
            <>
              <Link
                href="/viewMyFoundItem"
                className={navClass("/viewMyFoundItem")}
              >
                View Found Items
              </Link>

              <Link
                href="/addFoundItem"
                className={navClass("/addFoundItem")}
              >
                Add Found Item
              </Link>

              <Link href="/adminView" className={navClass("/adminView")}>
                View Lost Items
              </Link>

              <Link
                href="/contactRequests"
                className={navClass("/contactRequests")}
              >
                View My Contact Requests
              </Link>

              <Link href="/viewRating" className={navClass("/viewRating")}>
                View Ratings
              </Link>
            </>
          )}

          {/* Admin Navigation */}
          {session?.user?.role === "admin" && (
            <>
              <Link href="/adminView" className={navClass("/adminView")}>
                View Items
              </Link>

              <Link
                href="/approvePosts"
                className={navClass("/approvePosts")}
              >
                Approve Posts
              </Link>

              <Link
                href="/contactRequests"
                className={navClass("/contactRequests")}
              >
                Approve Contact Requests
              </Link>

              <Link
                href="/adminAnalytics"
                className={navClass("/adminAnalytics")}
              >
                Analytical Summary
              </Link>
            </>
          )}

          {/* Guest Navigation */}
          {!session && (
            <>
              <Link href="/about" className={navClass("/about")}>
                About Us
              </Link>

              <Link href="/contact" className={navClass("/contact")}>
                Contact Us
              </Link>
            </>
          )}
        </div>

        {/* Authentication Section */}
        <div className="flex items-center gap-4">
          {!session ? (
            <>
              <Link href="/logIn" className={`font-bold ${navClass("/logIn")}`}>
                Login
              </Link>

              <Link
                href="/signUp"
                className={`rounded-full bg-emerald-400 px-6 py-3 font-black text-slate-950 hover:bg-emerald-300 ${
                  pathname === "/signUp"
                    ? "ring-2 ring-emerald-400 ring-offset-4 ring-offset-slate-950"
                    : ""
                }`}
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <p className="font-bold text-emerald-400">
                {session.user?.name}
              </p>

              <button
                onClick={() => signOut({ callbackUrl: "/logIn" })}
                className="cursor-pointer rounded-full bg-emerald-400 px-6 py-3 font-black text-slate-950 hover:bg-emerald-300"
              >
                Log Out
              </button>
            </>
          )}
        </div>

      </nav>
    </header>
  );
}
