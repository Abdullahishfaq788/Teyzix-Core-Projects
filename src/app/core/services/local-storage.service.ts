import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Customer, RevenueData, SalesReport, DashboardWidget } from '../models/models';
import { INITIAL_CUSTOMERS, INITIAL_REVENUE_TREND, INITIAL_SALES_REPORT, DEFAULT_WIDGETS } from '../constants/constants';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  private isBrowser: boolean;

  private readonly CUSTOMERS_KEY = 'insightiq_customers';
  private readonly REVENUE_TREND_KEY = 'insightiq_revenue_trend';
  private readonly SALES_REPORT_KEY = 'insightiq_sales_report';
  private readonly THEME_KEY = 'insightiq_theme';
  private readonly WIDGETS_KEY = 'insightiq_widgets';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // --- Browser Check Utility ---
  private safeGet(key: string): string | null {
    if (this.isBrowser) {
      return localStorage.getItem(key);
    }
    return null;
  }

  private safeSet(key: string, value: string): void {
    if (this.isBrowser) {
      localStorage.setItem(key, value);
    }
  }

  // --- Customers ---
  getCustomers(): Customer[] {
    const data = this.safeGet(this.CUSTOMERS_KEY);
    if (!data) {
      this.saveCustomers(INITIAL_CUSTOMERS);
      return INITIAL_CUSTOMERS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_CUSTOMERS;
    }
  }

  saveCustomers(customers: Customer[]): void {
    this.safeSet(this.CUSTOMERS_KEY, JSON.stringify(customers));
  }

  addCustomer(customer: Customer): void {
    const customers = this.getCustomers();
    customers.unshift(customer); // Add to the beginning
    this.saveCustomers(customers);
  }

  updateCustomer(updated: Customer): void {
    const customers = this.getCustomers();
    const index = customers.findIndex(c => c.id === updated.id);
    if (index !== -1) {
      customers[index] = updated;
      this.saveCustomers(customers);
    }
  }

  deleteCustomer(id: string): void {
    let customers = this.getCustomers();
    customers = customers.filter(c => c.id !== id);
    this.saveCustomers(customers);
  }

  // --- Revenue & Sales Data ---
  getDashboardData(): { revenueTrend: RevenueData[]; salesReport: SalesReport[] } {
    const trendData = this.safeGet(this.REVENUE_TREND_KEY);
    const salesData = this.safeGet(this.SALES_REPORT_KEY);

    let revenueTrend = INITIAL_REVENUE_TREND;
    let salesReport = INITIAL_SALES_REPORT;

    if (!trendData) {
      this.safeSet(this.REVENUE_TREND_KEY, JSON.stringify(INITIAL_REVENUE_TREND));
    } else {
      try {
        revenueTrend = JSON.parse(trendData);
      } catch {
        revenueTrend = INITIAL_REVENUE_TREND;
      }
    }

    if (!salesData) {
      this.safeSet(this.SALES_REPORT_KEY, JSON.stringify(INITIAL_SALES_REPORT));
    } else {
      try {
        salesReport = JSON.parse(salesData);
      } catch {
        salesReport = INITIAL_SALES_REPORT;
      }
    }

    return { revenueTrend, salesReport };
  }

  saveDashboardData(revenueTrend: RevenueData[], salesReport: SalesReport[]): void {
    this.safeSet(this.REVENUE_TREND_KEY, JSON.stringify(revenueTrend));
    this.safeSet(this.SALES_REPORT_KEY, JSON.stringify(salesReport));
  }

  // --- Theme ---
  getTheme(): 'light' | 'dark' {
    const theme = this.safeGet(this.THEME_KEY);
    return theme === 'dark' ? 'dark' : 'light';
  }

  saveTheme(theme: 'light' | 'dark'): void {
    this.safeSet(this.THEME_KEY, theme);
  }

  // --- Widgets ---
  getWidgets(): DashboardWidget[] {
    const data = this.safeGet(this.WIDGETS_KEY);
    if (!data) {
      this.saveWidgets(DEFAULT_WIDGETS);
      return DEFAULT_WIDGETS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return DEFAULT_WIDGETS;
    }
  }

  saveWidgets(widgets: DashboardWidget[]): void {
    this.safeSet(this.WIDGETS_KEY, JSON.stringify(widgets));
  }

  // --- Database Resets ---
  resetDatabase(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.CUSTOMERS_KEY);
      localStorage.removeItem(this.REVENUE_TREND_KEY);
      localStorage.removeItem(this.SALES_REPORT_KEY);
      localStorage.removeItem(this.WIDGETS_KEY);
    }
  }
}
