export type KpiCard = {
  title: string;
  value: number | string;
  accentColor: string;
  iconBg: string;
  iconColor: string;
  badge?: string;
  badgeBg?: string;
  badgeColor?: string;
  trend?: "up" | "down";
  iconName: "hospital" | "pills" | "rupee" | "warning";
};

export const KPI_CARDS: KpiCard[] = [
  {
    title: "Active Pharmacies",
    value: "128",
    accentColor: "#378ADD",
    iconBg: "#EBF4FD",
    iconColor: "#185FA5",
    iconName: "hospital",
    badge: "+4 this week",
    badgeBg: "#EBF4FD",
    badgeColor: "#185FA5",
    trend: "up",
  },
  {
    title: "Drugs Monitored",
    value: "12,450",
    accentColor: "#7F77DD",
    iconBg: "#EEEDFE",
    iconColor: "#534AB7",
    iconName: "pills",
    badge: "+320 new",
    badgeBg: "#EEEDFE",
    badgeColor: "#534AB7",
    trend: "up",
  },
  {
    title: "Cost Savings Identified",
    value: "₹3.2M",
    accentColor: "#1D9E75",
    iconBg: "#E1F5EE",
    iconColor: "#0F6E56",
    iconName: "rupee",
    badge: "₹0.4M vs last month",
    badgeBg: "#E1F5EE",
    badgeColor: "#0F6E56",
    trend: "up",
  },
  {
    title: "Stock Alerts Today",
    value: "47",
    accentColor: "#E24B4A",
    iconBg: "#FCEBEB",
    iconColor: "#A32D2D",
    iconName: "warning",
    badge: "+12 since 9am",
    badgeBg: "#FCEBEB",
    badgeColor: "#A32D2D",
    trend: "down",
  },
];
