"use client";
import React from "react";

const Footer: React.FC = () => {
   const linkList: string[] = ["Privacy", "Terms", "Contact"]
  return (
    <footer className="mt-10 bg-white/80 backdrop-blur-sm shadow-[0_-1px_10px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center md:text-left">
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-blue-600">
            PHARMORIS
          </span>
          <span className="hidden md:block w-px h-3 bg-stone-200" />
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <p className="text-xs text-stone-300 tracking-wide hidden md:block">
          Smarter drug supply. Healthier outcomes.
        </p>
        <div className="flex items-center gap-2">
          {linkList.map((link) => (
            <span
              key={link}
              className="text-xs text-stone-400 hover:text-blue-600 cursor-pointer transition-all duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
            >
              {link}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
