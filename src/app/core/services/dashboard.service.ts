import { Injectable, computed, signal, Inject, PLATFORM_ID, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Customer, RevenueData, SalesReport, DashboardWidget, DashboardFilters, DashboardMetrics } from '../models/models';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private isBrowser: boolean;

  // --- Core State Signals ---
  readonly customers = signal<Customer[]>([]);
  readonly revenueTrend = signal<RevenueData[]>([]);
  readonly salesReport = signal<SalesReport[]>([]);
  readonly theme = signal<'light' | 'dark'>('light');
  readonly widgets = signal<DashboardWidget[]>([]);
  readonly filters = signal<DashboardFilters>({
    search: '',
    region: 'All',
    status: 'All',
    dateRange: { start: '', end: '' }
  });

  // --- Sort state for customer list ---
  readonly sortField = signal<keyof Customer>('name');
  readonly sortDirection = signal<'asc' | 'desc'>('asc');

  constructor(
    private storage: LocalStorageService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.loadState();

    // Effect to apply the theme class to HTML element whenever the theme signal changes
    effect(() => {
      const currentTheme = this.theme();
      if (this.isBrowser) {
        const root = document.documentElement;
        if (currentTheme === 'dark') {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      }
    });
  }

  // --- Load initial state from LocalStorage ---
  private loadState(): void {
    // Customers
    this.customers.set(this.storage.getCustomers());

    // Dashboard trend and sales report
    const dbData = this.storage.getDashboardData();
    this.revenueTrend.set(dbData.revenueTrend);
    this.salesReport.set(dbData.salesReport);

    // Theme
    this.theme.set(this.storage.getTheme());

    // Widgets customization
    this.widgets.set(this.storage.getWidgets());
  }

  // --- State Mutators ---
  toggleTheme(): void {
    const nextTheme = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(nextTheme);
    this.storage.saveTheme(nextTheme);
  }

  updateWidgets(updated: DashboardWidget[]): void {
    this.widgets.set(updated);
    this.storage.saveWidgets(updated);
  }

  resetDatabase(): void {
    this.storage.resetDatabase();
    this.loadState();
  }

  // --- Customer CRUD ---
  addCustomer(customer: Customer): void {
    this.storage.addCustomer(customer);
    this.customers.set(this.storage.getCustomers());
    this.recalculateSalesReport();
  }

  updateCustomer(customer: Customer): void {
    this.storage.updateCustomer(customer);
    this.customers.set(this.storage.getCustomers());
    this.recalculateSalesReport();
  }

  deleteCustomer(id: string): void {
    this.storage.deleteCustomer(id);
    this.customers.set(this.storage.getCustomers());
    this.recalculateSalesReport();
  }

  // Update sales report breakdown dynamically based on customer regions/revenues
  private recalculateSalesReport(): void {
    const currentCustomers = this.customers();
    const categoriesMap: Record<string, number> = {
      'SaaS Subscriptions': 0,
      'Cloud Hosting': 0,
      'Professional Services': 0,
      'Cybersecurity Add-ons': 0,
      'Hardware Appliances': 0
    };

    // Distribute revenues deterministically based on customer hash
    currentCustomers.forEach((cust, idx) => {
      const keys = Object.keys(categoriesMap);
      const cat = keys[idx % keys.length];
      categoriesMap[cat] += cust.revenue;
    });

    const total = Object.values(categoriesMap).reduce((sum, val) => sum + val, 0);

    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    const updatedReport: SalesReport[] = Object.keys(categoriesMap).map((cat, idx) => {
      const sales = categoriesMap[cat];
      const percentage = total > 0 ? Math.round((sales / total) * 100) : 0;
      return {
        category: cat,
        sales,
        percentage,
        color: colors[idx % colors.length]
      };
    });

    this.salesReport.set(updatedReport);
    // Persist changes
    this.storage.saveDashboardData(this.revenueTrend(), updatedReport);
  }

  // --- Computed Signals ---

  // Live filtered and sorted customer directory
  readonly filteredCustomers = computed(() => {
    const list = this.customers();
    const filter = this.filters();
    const search = filter.search.toLowerCase().trim();
    const region = filter.region;
    const status = filter.status;
    const { start, end } = filter.dateRange;

    let result = [...list];

    // Apply text search
    if (search) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(search) ||
        c.email.toLowerCase().includes(search) ||
        c.id.toLowerCase().includes(search)
      );
    }

    // Apply Region filter
    if (region && region !== 'All') {
      result = result.filter(c => c.region === region);
    }

    // Apply Status filter
    if (status && status !== 'All') {
      result = result.filter(c => c.status === status);
    }

    // Apply Date Range filter
    if (start) {
      const startDate = new Date(start);
      result = result.filter(c => new Date(c.joinDate) >= startDate);
    }
    if (end) {
      const endDate = new Date(end);
      result = result.filter(c => new Date(c.joinDate) <= endDate);
    }

    // Apply Sorting
    const field = this.sortField();
    const dir = this.sortDirection();

    result.sort((a, b) => {
      const valA = a[field];
      const valB = b[field];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return dir === 'asc' ? valA - valB : valB - valA;
      }

      const strA = String(valA).toLowerCase();
      const strB = String(valB).toLowerCase();

      if (strA < strB) return dir === 'asc' ? -1 : 1;
      if (strA > strB) return dir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  });

  // KPI Calculations
  readonly metrics = computed<DashboardMetrics>(() => {
    const list = this.customers();
    const totalRevenue = list.reduce((sum, c) => sum + c.revenue, 0);
    const totalCustomers = list.length;
    const totalOrders = list.reduce((sum, c) => sum + c.orders, 0);

    // Calculate conversion rate assuming a visitor base of (customers * 1200)
    // Capped between 1.5% and 8.5% for realism
    const rawConversion = totalCustomers > 0 ? (totalOrders / (totalCustomers * 1200)) * 100 : 0;
    const conversionRate = Math.max(1.5, Math.min(8.5, parseFloat(rawConversion.toFixed(2))));

    // Growth rates are calculated relative to last month's stats (mock comparisons)
    // We compute revenue growth from the monthly trend if available
    const trend = this.revenueTrend();
    let revenueGrowth = 12.4; // Default fallback
    if (trend.length >= 2) {
      const last = trend[trend.length - 1].revenue;
      const prev = trend[trend.length - 2].revenue;
      revenueGrowth = parseFloat((((last - prev) / prev) * 100).toFixed(1));
    }

    const customerGrowth = 8.2;
    const orderGrowth = 11.5;
    const conversionRateGrowth = 2.4;

    return {
      totalRevenue,
      revenueGrowth,
      totalCustomers,
      customerGrowth,
      totalOrders,
      orderGrowth,
      conversionRate,
      conversionRateGrowth
    };
  });

  // Customer Growth Area Chart Data (computes join trends over months)
  readonly customerGrowthTrend = computed(() => {
    const list = this.customers();
    const monthCounts: Record<string, number> = {};

    // Group customers by join month
    list.forEach(c => {
      const date = new Date(c.joinDate);
      const monthName = date.toLocaleString('default', { month: 'short' });
      monthCounts[monthName] = (monthCounts[monthName] || 0) + 1;
    });

    // Accumulate growth chronologically
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let runningTotal = 0;

    return months.map(m => {
      const newJoins = monthCounts[m] || 0;
      runningTotal += newJoins;
      return {
        month: m,
        newCustomers: newJoins,
        totalCustomers: runningTotal
      };
    });
  });

  // Sales Comparison Bar Chart Data (compares performance by Region)
  readonly regionalSalesReport = computed(() => {
    const list = this.customers();
    const regionMap: Record<string, { revenue: number; orders: number }> = {
      'North America': { revenue: 0, orders: 0 },
      'Europe': { revenue: 0, orders: 0 },
      'Asia': { revenue: 0, orders: 0 },
      'South America': { revenue: 0, orders: 0 },
      'Oceania': { revenue: 0, orders: 0 }
    };

    list.forEach(c => {
      if (regionMap[c.region]) {
        regionMap[c.region].revenue += c.revenue;
        regionMap[c.region].orders += c.orders;
      }
    });

    return Object.keys(regionMap).map(region => ({
      region,
      revenue: regionMap[region].revenue,
      orders: regionMap[region].orders
    }));
  });
}
