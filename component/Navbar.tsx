"use client";
import React, { useState } from "react";
import { navlinks } from "@/utils/links";
import { CiMenuBurger } from "react-icons/ci";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar() {
  const [statuslinks, setStatuslinks] = useState(false);
  const toggleLinks = () => {
    setStatuslinks(!statuslinks);
  };
  const pathname = usePathname() ?? "";
  return (
    <div>
      {/* จอมือถือ */}
      <div className="md:hidden flex justify-end py-5.5 relative">
        <button onClick={() => toggleLinks()}>
          <CiMenuBurger className="size-5" />
        </button>
        {statuslinks && (
          <div className="absolute right-0 top-10 flex flex-col bg-white shadow-sm rounded-lg text-sm p-2.5">
            {navlinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setStatuslinks(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
      {/* จอ md เป็นต้นไป */}
      <div className="hidden md:flex justify-end gap-6 py-5.5 font-semibold ">
        {navlinks.map((link, index) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={index}
              href={link.href}
              className={`transition duration-75 ease-out hover:scale-105 hover:text-green-600 ${isActive ? "text-green-600" : "text-black"}`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Navbar;
