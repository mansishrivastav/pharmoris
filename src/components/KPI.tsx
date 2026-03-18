import React from "react";
import StatCards from "./StatCards";
import { KPI_CARDS, KpiCard } from "@/data/kpidata";
import { FaHospital, FaPills, FaRupeeSign } from "react-icons/fa";
import { IoWarning } from "react-icons/io5";
import type { IconType } from "react-icons";
import { motion, AnimatePresence } from "motion/react";

const ICON_MAP: Record<KpiCard["iconName"], IconType> = {
  hospital: FaHospital,
  pills: FaPills,
  rupee: FaRupeeSign,
  warning: IoWarning,
};

const KPI: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2  }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-10 bg-stone-50 rounded-2xl"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        // animate={{ opacity: 1, x: 0 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="flex items-center justify-center gap-4 mb-4"
      >
        <h2 className="  text-blue-600 text-2xl font-bold">Analytics Cards</h2>
      </motion.div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card, i) => {
          const Icon = ICON_MAP[card.iconName];
          return (
            <StatCards
              key={i}
              {...card}
              icon={<Icon size={17} color={card.iconColor} />}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

export default KPI;
