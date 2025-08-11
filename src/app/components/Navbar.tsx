"use client";

/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import Sidbar from "./sidbar";
import Link from "next/link";
import Language from "./language";
import { useTranslations } from "next-intl";

const routes = [
  {
    name: "Home",
    path: " ",
  },
  {
    name: "Contact Us",
    path: "contact",
  },
];

const Navbar = () => {
  const t = useTranslations("Navbar");

  return (
    <div
      className={`flex items-center py-4 px-6 xl:px-0 justify-between font-Lora text-xl container mx-auto max-w-6xl border-b-2 border-slate-200 bg-white shadow-sm`}
    >
      <div className="flex items-center gap-3">
        <Link href={"/"}>
          <img src="/Vista Consulting Logo Design.png" alt="Logo" className="w-16 h-16 cursor-pointer hover:scale-105 transition-transform duration-200" />
        </Link>
      </div>

      <ul className="md:flex justify-center items-center font-semibold gap-12 hidden">
        {routes.map((route, index) => (
          <Link
            href={`/${route.path}`}
            key={index}
            className="cursor-pointer hover:text-[#1f8598] hover:border-b-2 border-[#1f8598] transition duration-300 px-2 py-1"
          >
            {t(route.name)}
          </Link>
        ))}
        <div className="ml-6">
          <Language />
        </div>
      </ul>
      <div className="md:hidden">
        <Sidbar />
      </div>
    </div>
  );
};

export default Navbar;
