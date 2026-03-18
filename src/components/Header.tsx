"use client";
import { useState } from "react";
import Navbar from "./Navbar";
import { RxCross2 } from "react-icons/rx";
import { FaBars } from "react-icons/fa";
import { motion, AnimatePresence } from "motion/react";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setMenuOpen((prev) => !prev);
  };
  return (
    <header className="sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <h1 className="text-blue-600 font-black text-2xl">PHARMORIS</h1>
        <div className="hidden md:flex flex-1 items-center justify-center">
          <Navbar />
        </div>
        <div className="hidden md:flex">
          <span>Notifications</span>
        </div>
        <button
          className="md:hidden flex flex-col "
          onClick={toggleMenu}
        >
          {menuOpen ? <RxCross2 /> : <FaBars />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-8 flex flex-col text-center  gap-4"
          >
            <Navbar />
            <span>Notifications</span>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
