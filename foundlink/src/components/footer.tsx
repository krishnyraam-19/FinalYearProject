
import Link from "next/link";

import {
  House,
  PackageSearch,
  Info,
  MessagesSquare,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {

  // Common styling for footer links
  const linkClass =
    "flex items-center gap-2 text-sm text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-emerald-400";

  // Common styling for icons
  const iconClass = "h-4 w-4 shrink-0";

  return (

    <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-white md:px-10">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-8 md:grid-cols-3">

          {/* Logo and Description */}
          <div>

            <Link
              href="/"
              className="text-xl font-black text-white"
            >
              Found<span className="text-emerald-400">Link</span> LK
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
              Sri Lanka's Lost & Found Management Platform.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-400">

              <ShieldCheck className={iconClass} />

              Safe. Simple. Reliable.

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h4 className="mb-4 text-base font-bold text-emerald-400">
              Quick Links
            </h4>

            <div className="space-y-3">

              <Link href="/" className={linkClass}>
                <House className={iconClass} />
                Home
              </Link>

              <Link href="/viewItem" className={linkClass}>
                <PackageSearch className={iconClass} />
                Lost Items
              </Link>

              <Link href="/about" className={linkClass}>
                <Info className={iconClass} />
                About Us
              </Link>

              <Link href="/contact" className={linkClass}>
                <MessagesSquare className={iconClass} />
                Contact Us
              </Link>

            </div>

          </div>

          {/* Contact Information */}
          <div>

            <h4 className="mb-4 text-base font-bold text-emerald-400">
              Contact
            </h4>

            <div className="space-y-3">

              <a
                href="mailto:support@foundlink.lk"
                className={linkClass}
              >
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                support@foundlink.lk
              </a>

              <p className="flex items-center gap-2 text-sm text-slate-400">

                <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />

                Colombo, Sri Lanka

              </p>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-slate-500">

          © {new Date().getFullYear()} FoundLink LK. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}
