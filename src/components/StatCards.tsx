"use client";
import { motion } from "motion/react";
import React from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  accentColor: string;
  iconBg: string;
  badge?: string;
  badgeBg: string;
  badgeColor: string;
  icon: React.ReactNode;
  trend?: "up" | "down";
};
const StatCards: React.FC<StatCardProps> = ({
  title,
  value,
  accentColor,
  iconBg,
  badge,
  badgeBg,
  badgeColor,
  icon,
  trend,
}: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden bg-white border border-stone-200 rounded-2xl p-5 cursor-pointer shadow-sm hover:shadow-lg transition-shadow duration-200"
    >
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: accentColor }}
      />
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-3.5"
        style={{ background: iconBg }}
      >
        {icon}
      </div>

      <p className="text-[11px] font-medium uppercase tracking-[0.07em] text-stone-400 mb-1">
        {title}
      </p>
      <p className="text-[30px] font-semibold font-mono tracking-tight text-stone-900 leading-none mb-3">
        {value}
      </p>
      {badge && (
        <span
          className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
          style={{ background: badgeBg, color: badgeColor }}
        >
          {trend === "up" ? "↑" : "↓"} {badge}
        </span>
      )}
    </motion.div>
  );
};

export default StatCards;
