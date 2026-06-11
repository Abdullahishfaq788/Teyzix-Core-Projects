export interface Customer {
  id: string;
  name: string;
  email: string;
  revenue: number;
  orders: number;
  status: 'Active' | 'Inactive' | 'Pending';
  region: 'North America' | 'Europe' | 'Asia' | 'South America' | 'Oceania';
  joinDate: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
  customers: number;
}

export interface SalesReport {
  category: string;
  sales: number;
  percentage: number;
  color: string;
}

export interface DashboardMetrics {
  totalRevenue: number;
  revenueGrowth: number;
  totalCustomers: number;
  customerGrowth: number;
  totalOrders: number;
  orderGrowth: number;
  conversionRate: number;
  conversionRateGrowth: number;
}

export interface DashboardWidget {
  id: string;
  name: string;
  visible: boolean;
  order: number;
  type: 'card' | 'chart';
}

export interface DateRange {
  start: string;
  end: string;
}

export interface DashboardFilters {
  search: string;
  region: string;
  status: string;
  dateRange: DateRange;
}
