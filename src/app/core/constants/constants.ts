import { Customer, RevenueData, SalesReport, DashboardWidget } from '../models/models';

export const INITIAL_REVENUE_TREND: RevenueData[] = [
  { month: 'Jan', revenue: 45000, orders: 320, customers: 280 },
  { month: 'Feb', revenue: 52000, orders: 380, customers: 310 },
  { month: 'Mar', revenue: 61000, orders: 450, customers: 350 },
  { month: 'Apr', revenue: 58000, orders: 410, customers: 390 },
  { month: 'May', revenue: 71000, orders: 520, customers: 430 },
  { month: 'Jun', revenue: 85000, orders: 630, customers: 490 },
  { month: 'Jul', revenue: 92000, orders: 690, customers: 550 },
  { month: 'Aug', revenue: 88000, orders: 640, customers: 600 },
  { month: 'Sep', revenue: 99000, orders: 720, customers: 670 },
  { month: 'Oct', revenue: 112000, orders: 810, customers: 740 },
  { month: 'Nov', revenue: 125000, orders: 900, customers: 820 },
  { month: 'Dec', revenue: 142000, orders: 1050, customers: 910 }
];

export const INITIAL_SALES_REPORT: SalesReport[] = [
  { category: 'SaaS Subscriptions', sales: 485000, percentage: 45, color: '#6366f1' },
  { category: 'Cloud Hosting', sales: 270000, percentage: 25, color: '#8b5cf6' },
  { category: 'Professional Services', sales: 162000, percentage: 15, color: '#10b981' },
  { category: 'Cybersecurity Add-ons', sales: 108000, percentage: 10, color: '#f59e0b' },
  { category: 'Hardware Appliances', sales: 54000, percentage: 5, color: '#ef4444' }
];

export const DEFAULT_WIDGETS: DashboardWidget[] = [
  { id: 'kpi_revenue', name: 'Total Revenue Card', visible: true, order: 1, type: 'card' },
  { id: 'kpi_customers', name: 'Total Customers Card', visible: true, order: 2, type: 'card' },
  { id: 'kpi_orders', name: 'Total Orders Card', visible: true, order: 3, type: 'card' },
  { id: 'kpi_growth', name: 'Monthly Growth Card', visible: true, order: 4, type: 'card' },
  { id: 'kpi_conversion', name: 'Conversion Rate Card', visible: true, order: 5, type: 'card' },
  { id: 'chart_revenue_trend', name: 'Revenue Trend Line Chart', visible: true, order: 6, type: 'chart' },
  { id: 'chart_sales_comparison', name: 'Sales Comparison Bar Chart', visible: true, order: 7, type: 'chart' },
  { id: 'chart_customer_growth', name: 'Customer Growth Area Chart', visible: true, order: 8, type: 'chart' },
  { id: 'chart_category_distribution', name: 'Category Distribution Donut Chart', visible: true, order: 9, type: 'chart' }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'C-001',
    name: 'Acme Corporation',
    email: 'billing@acme.com',
    revenue: 45000,
    orders: 34,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-01-15'
  },
  {
    id: 'C-002',
    name: 'Stark Industries',
    email: 'finance@stark.com',
    revenue: 125000,
    orders: 78,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-02-18'
  },
  {
    id: 'C-003',
    name: 'Globex Corporation',
    email: 'hank@globex.org',
    revenue: 28000,
    orders: 19,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-03-02'
  },
  {
    id: 'C-004',
    name: 'Initech LLC',
    email: 'peter@initech.net',
    revenue: 12500,
    orders: 10,
    status: 'Inactive',
    region: 'North America',
    joinDate: '2025-01-20'
  },
  {
    id: 'C-005',
    name: 'Umbrella Corporation',
    email: 'admin@umbrella.co.uk',
    revenue: 95000,
    orders: 54,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-04-12'
  },
  {
    id: 'C-006',
    name: 'Wayne Enterprises',
    email: 'bruce@wayne.corp',
    revenue: 185000,
    orders: 112,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-02-05'
  },
  {
    id: 'C-007',
    name: 'Cyberdyne Systems',
    email: 'info@cyberdyne.jp',
    revenue: 64000,
    orders: 42,
    status: 'Pending',
    region: 'Asia',
    joinDate: '2025-05-22'
  },
  {
    id: 'C-008',
    name: 'Tyrell Corporation',
    email: 'eldon@tyrell.io',
    revenue: 112000,
    orders: 65,
    status: 'Active',
    region: 'Asia',
    joinDate: '2025-06-01'
  },
  {
    id: 'C-009',
    name: 'Veer Goup',
    email: 'contact@veer.com.au',
    revenue: 33000,
    orders: 22,
    status: 'Active',
    region: 'Oceania',
    joinDate: '2025-03-10'
  },
  {
    id: 'C-010',
    name: 'Soylent Green Co',
    email: 'orders@soylent.com',
    revenue: 8200,
    orders: 5,
    status: 'Inactive',
    region: 'South America',
    joinDate: '2025-04-29'
  },
  {
    id: 'C-011',
    name: 'Hooli Inc.',
    email: 'gavin@hooli.xyz',
    revenue: 154000,
    orders: 90,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-01-08'
  },
  {
    id: 'C-012',
    name: 'Aperture Science',
    email: 'cave@aperture.com',
    revenue: 55000,
    orders: 31,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-07-04'
  },
  {
    id: 'C-013',
    name: 'Buy More',
    email: 'chuck@buymore.com',
    revenue: 18000,
    orders: 14,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-05-19'
  },
  {
    id: 'C-014',
    name: 'Nakamura Tech',
    email: 'hiro@nakamura.jp',
    revenue: 72000,
    orders: 48,
    status: 'Active',
    region: 'Asia',
    joinDate: '2025-08-11'
  },
  {
    id: 'C-015',
    name: 'Vandelay Industries',
    email: 'art@vandelay.com',
    revenue: 9400,
    orders: 6,
    status: 'Pending',
    region: 'Europe',
    joinDate: '2025-09-03'
  },
  {
    id: 'C-016',
    name: 'Dunder Mifflin',
    email: 'mscott@dundermifflin.com',
    revenue: 41000,
    orders: 28,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-03-24'
  },
  {
    id: 'C-017',
    name: 'Prestige Worldwide',
    email: 'dale@prestige.org',
    revenue: 3500,
    orders: 2,
    status: 'Inactive',
    region: 'South America',
    joinDate: '2025-10-15'
  },
  {
    id: 'C-018',
    name: 'Schnittke & Co',
    email: 'info@schnittke.de',
    revenue: 59000,
    orders: 37,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-06-25'
  },
  {
    id: 'C-019',
    name: 'Oscorp Technologies',
    email: 'norman@oscorp.com',
    revenue: 145000,
    orders: 88,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-05-14'
  },
  {
    id: 'C-020',
    name: 'Madrigal Electromotive',
    email: 'lydia@madrigal.de',
    revenue: 168000,
    orders: 104,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-04-02'
  },
  {
    id: 'C-021',
    name: 'Tessier-Ashpool SA',
    email: '3jane@tessier-ashpool.ch',
    revenue: 210000,
    orders: 140,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-02-12'
  },
  {
    id: 'C-022',
    name: 'Reynholm Industries',
    email: 'douglas@reynholm.co.uk',
    revenue: 48000,
    orders: 35,
    status: 'Active',
    region: 'Europe',
    joinDate: '2025-07-29'
  },
  {
    id: 'C-023',
    name: 'Momcorp',
    email: 'mom@momcorp.com',
    revenue: 295000,
    orders: 210,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-01-02'
  },
  {
    id: 'C-024',
    name: 'LexCorp',
    email: 'lex@lexcorp.com',
    revenue: 135000,
    orders: 80,
    status: 'Active',
    region: 'North America',
    joinDate: '2025-08-30'
  },
  {
    id: 'C-025',
    name: 'Sacre Bleu Co',
    email: 'pierre@sacrebleu.fr',
    revenue: 22000,
    orders: 15,
    status: 'Pending',
    region: 'Europe',
    joinDate: '2025-11-04'
  }
];
