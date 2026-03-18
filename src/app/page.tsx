"use client";
import CostChart from "@/components/CostChart";
import Footer from "@/components/Footer";
import KPI from "@/components/KPI";
import MedicineSupply from "@/components/MedicineSupply";
import { medicineData } from "@/data/medicinedata";
import { motion } from "motion/react";

export default function Home() {

  return (
    <>
      <KPI />
      <MedicineSupply data={medicineData} />
      <CostChart />
      <Footer />
    </>
  );
}
