
"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

export const Navbar = () => {

    const { data: session } = useSession();
    const pathname = usePathname();
    console.log("NAVBAR COMPONENT LOADED");
    console.log("Current pathname:", pathname);
    console.log("Current pathname:", pathname);

    // Highlight the currently selected navigation tab
    const navClass = (href: string) => {
        return `px-3 py-2 rounded-md transition-all duration-200 ${
            pathname === href
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
        }`;
    };

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
          <p className="text-red-600 font-bold">
            Current Path: {pathname}
            Hello
          </p>

            <div className="container mx-auto flex items-center justify-between px-4 py-4">

                {/* Website Logo */}
                <Link
                    href="/"
                    className="text-xl font-bold text-blue-600"
                >
                    Found Link LK
                </Link>

                <div className="hidden md:flex items-center space-x-2">

                    <Link href="/" className={navClass("/")}>
                        Home
                    </Link>

                    {/* User only */}
                    {session?.user?.role === "user" && (
                        <>
                            <Link
                                href="/addItem"
                                className={navClass("/addItem")}
                            >
                                Add Lost Items
                            </Link>

                            <Link
                                href="/viewItem"
                                className={navClass("/viewItem")}
                            >
                                View My Items
                            </Link>

                            <Link
                                href="/adminView"
                                className={navClass("/adminView")}
                            >
                                View All Items
                            </Link>

                            <Link
                                href="/viewResolvedItem"
                                className={navClass("/viewResolvedItem")}
                            >
                                View Resolved Items
                            </Link>
                        </>
                    )}

                    {/* Volunteer only */}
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

                            <Link
                                href="/adminView"
                                className={navClass("/adminView")}
                            >
                                View All Items
                            </Link>

                            <Link
                                href="/viewRating"
                                className={navClass("/viewRating")}
                            >
                                View Ratings
                            </Link>
                        </>
                    )}

                    {/* Admin only */}
                    {session?.user?.role === "admin" && (
                        <>
                            <Link
                                href="/adminView"
                                className={navClass("/adminView")}
                            >
                                View All Items
                            </Link>

                            <Link
                                href="/approvePosts"
                                className={navClass("/approvePosts")}
                            >
                                Approve Posts
                            </Link>

                            <Link
                                href="/adminAnalytics"
                                className={navClass("/adminAnalytics")}
                            >
                                Analytical Summary
                            </Link>
                        </>
                    )}

                    {/* Authentication */}
                    {!session ? (
                        <Link
                            href="/logIn"
                            className={navClass("/logIn")}
                        >
                            Log In
                        </Link>
                    ) : (
                        <>
                            <p className="ml-4 font-medium text-gray-700">
                                {session.user?.name}
                            </p>

                            <button
                                onClick={() =>
                                    signOut({ callbackUrl: "/logIn" })
                                }
                                className="cursor-pointer text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full transition-colors"
                            >
                                Log Out
                            </button>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
};
