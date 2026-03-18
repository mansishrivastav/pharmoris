export type MedicineSupplyProps = {
  drugName: string;
  manufacturer: string;
  stockStatus: "In Stock" | "Low" | "Out";
  priceChange: string;
  lastUpdated: string;
};

export type StockStatus = MedicineSupplyProps["stockStatus"];

export const stockConfig: Record<StockStatus, { badge: string; dot: string }> =
  {
    "In Stock": {
      badge: "bg-emerald-50 text-emerald-800",
      dot: "bg-emerald-500",
    },
    Low: {
      badge: "bg-amber-50 text-amber-800",
      dot: "bg-amber-400",
    },
    Out: {
      badge: "bg-red-50 text-red-800",
      dot: "bg-red-500",
    },
  };
export const medicineData: MedicineSupplyProps[] = [
  {
    drugName: "Paracetamol",
    manufacturer: "Cipla",
    stockStatus: "In Stock",
    priceChange: "+2%",
    lastUpdated: "2 hrs ago",
  },
  {
    drugName: "Ibuprofen",
    manufacturer: "Sun Pharma",
    stockStatus: "Low",
    priceChange: "-1.5%",
    lastUpdated: "5 hrs ago",
  },
  {
    drugName: "Amoxicillin",
    manufacturer: "Dr. Reddy's",
    stockStatus: "Out",
    priceChange: "+3.2%",
    lastUpdated: "1 day ago",
  },
  {
    drugName: "Metformin",
    manufacturer: "Lupin",
    stockStatus: "In Stock",
    priceChange: "-0.8%",
    lastUpdated: "3 hrs ago",
  },
  {
    drugName: "Atorvastatin",
    manufacturer: "Zydus",
    stockStatus: "Low",
    priceChange: "+1.1%",
    lastUpdated: "6 hrs ago",
  },
  {
    drugName: "Azithromycin",
    manufacturer: "Aurobindo",
    stockStatus: "Out",
    priceChange: "+4.5%",
    lastUpdated: "2 days ago",
  },
  {
    drugName: "Pantoprazole",
    manufacturer: "Torrent Pharma",
    stockStatus: "In Stock",
    priceChange: "-2.3%",
    lastUpdated: "1 hr ago",
  },
  {
    drugName: "Cetirizine",
    manufacturer: "Alkem",
    stockStatus: "In Stock",
    priceChange: "+0.5%",
    lastUpdated: "30 mins ago",
  },
  {
    drugName: "Dolo 650",
    manufacturer: "Micro Labs",
    stockStatus: "Low",
    priceChange: "+1.9%",
    lastUpdated: "4 hrs ago",
  },
  {
    drugName: "Insulin",
    manufacturer: "Novo Nordisk",
    stockStatus: "Out",
    priceChange: "-3.1%",
    lastUpdated: "1 day ago",
  },
  {
    drugName: "Omeprazole",
    manufacturer: "Sun Pharma",
    stockStatus: "In Stock",
    priceChange: "+0.9%",
    lastUpdated: "2 hrs ago",
  },
  {
    drugName: "Clopidogrel",
    manufacturer: "Dr. Reddy's",
    stockStatus: "Low",
    priceChange: "-1.2%",
    lastUpdated: "7 hrs ago",
  },
];
