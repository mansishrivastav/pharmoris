"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LineChart,
  Line,
  AreaChart,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  YAxis,
  Area,
} from "recharts";
import { chartData, type ChartPoint } from "@/data/chartdata";
import { TooltipProps } from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-stone-200 rounded-xl px-3 py-2 shadow-md text-xs">
      <p className="text-[11px] uppercase tracking-widest text-stone-400 mb-0.5">
        {label}
      </p>
      <p className="font-mono font-medium text-stone-900 text-sm">
        ₹{payload[0].value.toLocaleString()}
      </p>
    </div>
  );
};

const CostChart = () => {
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const peak = Math.max(...chartData.map((d) => d.savings));
  const first = chartData[0].savings;
  const last = chartData[chartData.length - 1].savings;
  const growth = (((last - first) / first) * 100).toFixed(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2  }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-stone-50 rounded-2xl p-5 mt-4 m-12"
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        // animate={{ opacity: 1, x: 0 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="text-center"
      >
        <h2 className="  text-blue-600 text-2xl font-bold">
          Cost Savings Over Time
        </h2>
        <div className="mb-8">
          <div className="flex justify-end gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-stone-400">
                Peak
              </p>
              <p className="font-mono font-semibold text-stone-900 text-lg tracking-tight">
                ₹{(peak / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-widest text-stone-400">
                Growth
              </p>
              <p className="font-mono font-semibold text-emerald-700 text-lg tracking-tight">
                +{growth}%
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        // animate={{ opacity: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="w-full h-[260px]"
      >
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="0"
                stroke="#ECEAE4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="none"
                tick={{ fill: "#B8B4AE", fontSize: 11, fontFamily: "DM Sans" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="none"
                tick={{ fill: "#B8B4AE", fontSize: 10, fontFamily: "DM Sans" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${v / 1000}K`}
                width={40}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#ECEAE4", strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="savings"
                stroke="#2563EB"
                strokeWidth={2.5}
                fill="url(#savingsGrad)"
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#fff",
                  stroke: "#2563EB",
                  strokeWidth: 2,
                }}
                isAnimationActive
                animationDuration={1000}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full bg-stone-100 animate-pulse rounded-xl" />
        )}
      </motion.div>
    </motion.div>
  );
};

export default CostChart;
