import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";
import React from "react";

export default function InfoBar() {
  return (
    <div className="bg-zinc-950 relative font-semibold items-center text-[15px] pl-6 flex justify-between text-white">
      <h2 className="italic">- By His Spirit</h2>

      <ul className="flex gap-6 items-center">
        {/* Social Icons */}
        <li className="flex gap-4 items-center">
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-amber-400 transition"
          >
            <Facebook className="w-4 h-4" />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-amber-400 transition"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            href="#"
            aria-label="X"
            className="hover:text-amber-400 transition"
          >
            <Twitter className="w-4 h-4" />
          </a>

          <a
            href="#"
            aria-label="YouTube"
            className="hover:text-amber-400 transition"
          >
            <Youtube className="w-4 h-4" />
          </a>
        </li>

        {/* Email CTA */}
        <li className="bg-amber-400 flex gap-2 items-center px-4 py-2 text-black">
          <p>info@cornerstoneduluth.org</p>

          <div className="bg-zinc-100 grid place-content-center w-5 h-5 rounded-full">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </li>
      </ul>
    </div>
  );
}
