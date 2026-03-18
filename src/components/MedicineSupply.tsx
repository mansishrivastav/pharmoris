import { MedicineSupplyProps, stockConfig } from "@/data/medicinedata";
import { motion, AnimatePresence } from "motion/react";
import React from "react";

type Props = {
  data: MedicineSupplyProps[];
};
const MedicineSupply = ({ data }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      // animate={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
       viewport={{ once: true, amount: 0.2  }}
      className="bg-stone-50 rounded-2xl p-4 md:p-5 mx-4 md:mx-8 lg:mx-12 my-6"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        // animate={{ opacity: 1, x: 0 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="flex items-center justify-center gap-4 mb-4"
        
      >
        <h2 className="  text-blue-600 text-2xl font-bold">Medicine Supply</h2>
        <span className="text-xs text-stone-500 bg-stone-200 px-3 py-1 rounded-full">
          
          {data.length} drugs
        </span>
      </motion.div>
      <div className="rounded-xl border border-stone-200 overflow-hidden w-full">
        <table className="w-full text-left bg-white table-fixed">
          <thead className="border-b text-stone-500">
        
            <motion.tr
              initial={{ opacity: 0 }}
              // animate={{ opacity: 1 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            className="bg-stone-50 border-b border-stone-200 "
            >
              {[
                "Drug Name",
                "Manufacturer",
                "Stock Status",
                "Price Change",
                "Last Updated",
              ].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-[11px] font-medium uppercase tracking-[0.07em] text-stone-400 whitespace-normal break-words"
                >
                  {col}
                </th>
              ))}
            </motion.tr>
          </thead>
          <tbody>
              <AnimatePresence mode="popLayout">
            {data.map((medicine, i) => {
              const stock = stockConfig[medicine.stockStatus];
              const isUp = medicine.priceChange.startsWith("+");
              return (
                <motion.tr
                   key={`${medicine.drugName}-${i}`}
                    initial={{ opacity: 0, x: -16 }}
                    // animate={{ opacity: 1, x: 0 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{
                      delay: 0.25 + i * 0.05,
                      duration: 0.3,
                      ease: "easeOut",
                    }}
               
                  className="border-b border-stone-100 last:border-none hover:bg-stone-50 transition-colors duration-150"
                >
                  <td className="px-4 py-3 text-sm font-medium text-stone-900 whitespace-nowrap  max-w-0">
                    {medicine.drugName}
                  </td>
                  <td className="px-4 py-3 text-sm text-stone-500  max-w-0">
                    {medicine.manufacturer}
                  </td>
                  <td className="px-4 py-3  max-w-0">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full ${stock?.badge}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${stock?.dot}`}
                      />
                      {medicine.stockStatus}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-sm font-mono font-medium  max-w-0 ${isUp ? "text-emerald-700" : "text-red-700"}`}
                  >
                    {isUp ? "↑" : "↓"} {medicine.priceChange}
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-400 truncate  max-w-0">
                    {medicine.lastUpdated}
                  </td>
                </motion.tr>
              );
            })}
          </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default MedicineSupply;



