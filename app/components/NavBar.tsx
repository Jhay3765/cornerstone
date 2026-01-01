"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-30 shadow-md">
      {/* Top Utility Bar */}

      {/* Main Navigation */}
      <nav className="bg-white px-12 py-6">
        <div className="mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex gap-1 items-center">
            <img
              src="/logo.png
          
          "
              className="w-12 h-12"
              alt=""
            />
            <h2 className="text-3xl font-black tracking-tighter">
              Cornerstone Church
            </h2>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex   items-center gap-8 text-base font-medium">
            <li>
              <a href="/" className="hover:text-[#f6b332]">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-[#f6b332]">
                About
              </a>
            </li>
            {/* Events */}
            <li className="flex items-center gap-1 cursor-pointer hover:text-[#f6b332]">
              <a href="/events">Events</a>
              <ChevronDown className="w-4 h-4 mt-1  " />
            </li>

            {/* Ministries */}
            <li className="flex items-center gap-1 cursor-pointer hover:text-[#f6b332]">
              <a href="/ministries">Ministries</a>
              <ChevronDown className="w-4 h-4 mt-1" />
            </li>
            <li>
              <a href="/messages" className="hover:text-[#f6b332]">
                Messages
              </a>
            </li>
          </ul>

          {/* Mobile Button */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-xl">
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden border-t bg-white">
            <ul className="flex flex-col p-4 gap-4 text-sm">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>

              <li>
                <a href="/messages">Messages</a>
              </li>
              <li>
                <a
                  href="/give"
                  className="inline-block bg-black text-white px-4 py-2 rounded-full"
                >
                  Give
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
