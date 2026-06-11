import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../core/services/dashboard.service';
import { GlassmorphismDirective } from '../../shared/directives/glassmorphism.directive';
import { FormatNumberPipe } from '../../shared/pipes/format-number.pipe';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassmorphismDirective, FormatNumberPipe, NgApexchartsModule],
  template: `
    <div class="space-y-8">
      
      <!-- Page Header -->
      <div>
        <h2 class="font-outfit text-3xl font-extrabold tracking-tight dark:text-white">Business Intelligence Analytics</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">Analyze performance curves, client growth trajectories, and regional revenue maps.</p>
      </div>

      <!-- Advanced Filter Panel -->
      <div appGlassmorphism class="p-6 [interactive]=false no-print">
        <div class="flex flex-col gap-4">
          <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm">filter_alt</span> Dynamic Filter Engine
            </span>
            <button 
              (click)="clearFilters()" 
              class="text-xs text-indigo-500 hover:text-indigo-600 font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- Region Filter -->
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Territory Region</label>
              <select 
                [ngModel]="dashboardService.filters().region"
                (ngModelChange)="onRegionChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
              >
                <option value="All">All Regions</option>
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="South America">South America</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            <!-- Status Filter -->
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Account Status</label>
              <select 
                [ngModel]="dashboardService.filters().status"
                (ngModelChange)="onStatusChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <!-- Start Date Picker -->
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Start Date</label>
              <input 
                type="date"
                [ngModel]="dashboardService.filters().dateRange.start"
                (ngModelChange)="onStartDateChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
              />
            </div>

            <!-- End Date Picker -->
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold uppercase tracking-wider text-slate-400">End Date</label>
              <input 
                type="date"
                [ngModel]="dashboardService.filters().dateRange.end"
                (ngModelChange)="onEndDateChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Main Visualizations Grid -->
      <div class="grid grid-cols-1 gap-6">
        
        <!-- Row 1: Line Chart (Full Width) -->
        <div appGlassmorphism [interactive]="false" class="p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="font-outfit font-bold text-lg dark:text-white">Annual Financial Curves</h3>
              <p class="text-xs text-slate-400">Dynamic comparison between gross revenues and absolute volumes of orders processed.</p>
            </div>
          </div>
          <div class="h-88 relative">
            <apx-chart
              [series]="revenueTrendSeries()"
              [chart]="lineChartOptions.chart"
              [xaxis]="lineChartOptions.xaxis"
              [stroke]="lineChartOptions.stroke"
              [colors]="lineChartOptions.colors"
              [tooltip]="lineChartOptions.tooltip"
              [dataLabels]="lineChartOptions.dataLabels"
              [grid]="lineChartOptions.grid"
              [theme]="chartThemeOptions()"
            ></apx-chart>
          </div>
        </div>

        <!-- Row 2: Customer Growth Area Chart & Regional Sales Bar Chart -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- Customer Growth Area Chart -->
          <div appGlassmorphism [interactive]="false" class="p-6">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-outfit font-bold text-lg dark:text-white">Customer Acquisition Trajectory</h3>
                <p class="text-xs text-slate-400">Cumulative scale of active business partners onboarded during the year.</p>
              </div>
            </div>
            <div class="h-80 relative">
              <apx-chart
                [series]="customerGrowthSeries()"
                [chart]="areaChartOptions.chart"
                [xaxis]="areaChartOptions.xaxis"
                [colors]="areaChartOptions.colors"
                [stroke]="areaChartOptions.stroke"
                [fill]="areaChartOptions.fill"
                [dataLabels]="areaChartOptions.dataLabels"
                [tooltip]="areaChartOptions.tooltip"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>

          <!-- Regional Sales Bar Chart -->
          <div appGlassmorphism [interactive]="false" class="p-6">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-outfit font-bold text-lg dark:text-white">Territory Performance Metrics</h3>
                <p class="text-xs text-slate-400">Billed amounts and transaction volumes categorized by regional boundaries.</p>
              </div>
            </div>
            <div class="h-80 relative">
              <apx-chart
                [series]="regionalSalesSeries()"
                [chart]="barChartOptions.chart"
                [xaxis]="barChartOptions.xaxis"
                [colors]="barChartOptions.colors"
                [dataLabels]="barChartOptions.dataLabels"
                [tooltip]="barChartOptions.tooltip"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>

        </div>

        <!-- Row 3: Product Mix Donut & Regional Table Summary -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Category distribution -->
          <div appGlassmorphism [interactive]="false" class="p-6 flex flex-col justify-between">
            <div class="mb-4">
              <h3 class="font-outfit font-bold text-lg dark:text-white">Category Sales Distribution</h3>
              <p class="text-xs text-slate-400">Product revenue categories breakdown.</p>
            </div>
            <div class="h-80 flex items-center justify-center relative">
              <apx-chart
                [series]="donutChartSeries()"
                [chart]="donutChartOptions.chart"
                [labels]="donutChartLabels()"
                [colors]="donutChartColors()"
                [legend]="donutChartOptions.legend"
                [stroke]="donutChartOptions.stroke"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>

          <!-- Regional details table -->
          <div appGlassmorphism [interactive]="false" class="p-6 lg:col-span-2 flex flex-col justify-between">
            <div class="mb-6">
              <h3 class="font-outfit font-bold text-lg dark:text-white">Regional Stats Ledger</h3>
              <p class="text-xs text-slate-400">Summarized transactional aggregates grouped by territory.</p>
            </div>

            <div class="overflow-x-auto flex-1 flex flex-col justify-center">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th class="text-right">Transaction Volume</th>
                    <th class="text-right">Total Invoiced</th>
                    <th class="text-right">Average Ticket</th>
                  </tr>
                </thead>
                <tbody>
                  @for (reg of regionalReport(); track reg.region) {
                    <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td class="font-bold text-xs dark:text-white">{{ reg.region }}</td>
                      <td class="text-right text-xs text-slate-500 dark:text-slate-400">{{ reg.orders | formatNumber:'decimal':0 }}</td>
                      <td class="text-right font-semibold text-xs text-indigo-600 dark:text-indigo-400">{{ reg.revenue | formatNumber:'currency':0 }}</td>
                      <td class="text-right text-xs text-slate-500 dark:text-slate-400">
                        {{ (reg.orders > 0 ? reg.revenue / reg.orders : 0) | formatNumber:'currency':0 }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  `
})
export class AnalyticsComponent {
  protected readonly dashboardService = inject(DashboardService);

  clearFilters(): void {
    this.dashboardService.filters.set({
      search: '',
      region: 'All',
      status: 'All',
      dateRange: { start: '', end: '' }
    });
  }

  // Filter handlers
  onRegionChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, region: val }));
  }

  onStatusChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, status: val }));
  }

  onStartDateChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, dateRange: { ...f.dateRange, start: val } }));
  }

  onEndDateChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, dateRange: { ...f.dateRange, end: val } }));
  }

  // --- Dynamic calculations from signals ---

  readonly regionalReport = computed(() => this.dashboardService.regionalSalesReport());

  // Dynamic Theme options for charts
  readonly chartThemeOptions = computed(() => {
    return {
      mode: this.dashboardService.theme() as 'light' | 'dark',
      palette: 'palette1'
    };
  });

  // 1. Line Chart: Revenue trends
  readonly revenueTrendSeries = computed(() => {
    const trend = this.dashboardService.revenueTrend();
    return [
      { name: 'Revenue', data: trend.map(t => t.revenue) },
      { name: 'Target', data: trend.map(t => Math.round(t.revenue * 0.9 + 5000)) }
    ];
  });

  readonly lineChartOptions: any = {
    chart: {
      type: 'line',
      height: 320,
      zoom: { enabled: true },
      toolbar: { show: true }
    },
    colors: ['#6366f1', '#e2e8f0'],
    stroke: { curve: 'smooth', width: [4, 2], dashArray: [0, 5] },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      labels: { style: { colors: '#94a3b8' } }
    },
    dataLabels: { enabled: false },
    grid: { borderColor: '#e2e8f0', strokeDashArray: 3 },
    tooltip: { y: { formatter: (val: number) => `$${val.toLocaleString()}` } }
  };

  // 2. Area Chart: Customer growth trends
  readonly customerGrowthSeries = computed(() => {
    const trend = this.dashboardService.customerGrowthTrend();
    return [
      { name: 'Total Accounts', data: trend.map(t => t.totalCustomers) },
      { name: 'New Signups', data: trend.map(t => t.newCustomers) }
    ];
  });

  readonly areaChartOptions: any = {
    chart: {
      type: 'area',
      height: 300,
      toolbar: { show: false }
    },
    colors: ['#8b5cf6', '#10b981'],
    stroke: { curve: 'smooth', width: 2 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 95]
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      labels: { style: { colors: '#94a3b8' } }
    },
    dataLabels: { enabled: false },
    tooltip: { y: { formatter: (val: number) => `${val} accounts` } }
  };

  // 3. Bar Chart: Regional sales comparison
  readonly regionalSalesSeries = computed(() => {
    const report = this.regionalReport();
    return [
      { name: 'Revenues', data: report.map(r => r.revenue) },
      { name: 'Orders', data: report.map(r => r.orders * 80) } // Scale orders for comparison
    ];
  });

  readonly barChartOptions: any = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false }
    },
    colors: ['#6366f1', '#f59e0b'],
    xaxis: {
      categories: ['North America', 'Europe', 'Asia', 'South America', 'Oceania'],
      labels: { style: { colors: '#94a3b8' } }
    },
    dataLabels: { enabled: false },
    tooltip: { y: { formatter: (val: number, opts?: any) => (opts?.seriesIndex === 0) ? `$${val.toLocaleString()}` : `${Math.round(val / 80)} transactions` } }
  };

  // 4. Donut Chart: Sales Mix categories
  readonly donutChartSeries = computed(() => {
    const report = this.dashboardService.salesReport();
    return report.map(r => r.sales);
  });

  readonly donutChartLabels = computed(() => {
    const report = this.dashboardService.salesReport();
    return report.map(r => r.category);
  });

  readonly donutChartColors = computed(() => {
    const report = this.dashboardService.salesReport();
    return report.map(r => r.color);
  });

  readonly donutChartOptions: any = {
    chart: {
      type: 'donut',
      height: 300
    },
    stroke: { show: false },
    legend: {
      position: 'bottom',
      fontSize: '11px',
      labels: { colors: '#94a3b8' }
    }
  };
}
