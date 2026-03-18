PHARMORIS Dashboard
A clean, responsive, high-clarity frontend page for PHARMORIS, a pharmaceutical intelligence platform. This project focuses on modern and credible user experience.

Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)
- Recharts (for chart)

Key Features
1. Header & Navigation
- Header with platform branding
- Navigation: Dashboard, Insights, Supply, Settings
- Responsive mobile menu.

2. KPI Cards

- Displays key metrics:
- Active Pharmacies
- Drugs Monitored
- Cost Savings Identified
- Stock Alerts Today

3. Medicine Supply Table

Responsive table
Columns:
- Drug Name
- Manufacturer
- Stock Status
- Price Change
- Last Updated

4. Cost Savings Chart

- Area chart showing savings over time
- Smooth loading and reveal animation
- Custom tooltip and gradient styling
- Built using Recharts

Engineering Decisions
- Component-based architecture
- Reusable components like Header, StatCard, MedicineSupply, and CostChart

Separation of concerns
- Data stored in dedicated .ts files for scalability and clarity

Responsiveness strategy
- Flexbox & grid for layout

- Adaptive spacing for different breakpoints

- Performance considerations

- Avoided unnecessary re-renders

- Controlled animations for smooth UX

- Conditional chart rendering to prevent hydration issues

Folder Structure (Simplified)
/app
  layout.tsx
  page.tsx
/components
  Header.tsx
  Navbar.tsx
  KPI.tsx
  StatCard.tsx
  MedicineSupply.tsx
  CostChart.tsx
  Footer.tsx
/data
  kpidata.ts
  chartdata.ts
  medicinedata.ts

Getting Started
npm install
npm run dev
  