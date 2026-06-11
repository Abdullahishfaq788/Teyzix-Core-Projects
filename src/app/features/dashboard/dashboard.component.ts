import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { GlassmorphismDirective } from '../../shared/directives/glassmorphism.directive';
import { FormatNumberPipe } from '../../shared/pipes/format-number.pipe';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, GlassmorphismDirective, FormatNumberPipe, NgApexchartsModule],
  template: `
    <div class="space-y-8">
      
      <!-- Top Section with Title and Customize Widget Button -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="font-outfit text-3xl font-extrabold tracking-tight dark:text-white">Business Intelligence</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">InsightIQ live overview dashboard of sales performance, orders, and customer activities.</p>
        </div>
        
        <div class="flex items-center gap-3 no-print">
          <!-- Widget Customize Button -->
          <button 
            (click)="toggleCustomizer()" 
            class="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/80 flex items-center gap-2 transition-colors cursor-pointer dark:text-white shadow-sm"
          >
            <span class="material-symbols-outlined text-sm">tune</span> Customize Widgets
          </button>
          
          <button 
            routerLink="/reports"
            class="px-4 py-2 gradient-indigo-violet text-white text-xs font-semibold rounded-xl hover:opacity-90 flex items-center gap-2 transition-opacity shadow-lg shadow-indigo-500/20"
          >
            <span class="material-symbols-outlined text-sm font-light">download</span> Export Reports
          </button>
        </div>
      </div>

      <!-- Widget Customization Panel Drawer -->
      @if (isCustomizerOpen()) {
        <div class="fixed inset-0 bg-slate-950/20 backdrop-blur-sm z-30 no-print" (click)="isCustomizerOpen.set(false)"></div>
        <div class="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-950 shadow-2xl p-6 z-40 border-l border-slate-200 dark:border-slate-900 animate-slide-in no-print text-slate-800 dark:text-white">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
            <h3 class="font-outfit font-bold text-lg">Customize Dashboard</h3>
            <button (click)="isCustomizerOpen.set(false)" class="text-slate-400 hover:text-slate-600">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          <p class="text-xs text-slate-400 mb-6">Toggle which cards and charts you would like to display on your workspace overview.</p>
          
          <div class="space-y-4">
            <p class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-900 pb-1">KPI Cards</p>
            @for (widget of kpiWidgets(); track widget.id) {
              <label class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors">
                <span class="text-xs font-medium">{{ widget.name }}</span>
                <input 
                  type="checkbox" 
                  [checked]="widget.visible" 
                  (change)="toggleWidgetVisibility(widget.id)"
                  class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </label>
            }

            <p class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-6 border-b border-slate-100 dark:border-slate-900 pb-1">Analytics Charts</p>
            @for (widget of chartWidgets(); track widget.id) {
              <label class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl cursor-pointer hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors">
                <span class="text-xs font-medium">{{ widget.name }}</span>
                <input 
                  type="checkbox" 
                  [checked]="widget.visible" 
                  (change)="toggleWidgetVisibility(widget.id)"
                  class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 bg-transparent"
                />
              </label>
            }
          </div>

          <button 
            (click)="resetWidgets()" 
            class="w-full mt-8 py-2 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300 transition-colors"
          >
            Reset Layout Options
          </button>
        </div>
      }

      <!-- KPI Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        
        <!-- Revenue Card -->
        @if (isWidgetVisible('kpi_revenue')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between h-40">
            <div class="flex items-start justify-between">
              <div class="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <span class="material-symbols-outlined">payments</span>
              </div>
              <span [class]="'text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ' + 
                (dashboardService.metrics().revenueGrowth >= 0 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400')"
              >
                <span class="material-symbols-outlined text-[10px]">{{ dashboardService.metrics().revenueGrowth >= 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
                {{ dashboardService.metrics().revenueGrowth | formatNumber:'growth' }}
              </span>
            </div>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <p class="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Revenue</p>
                <h3 class="font-outfit text-2xl font-black mt-1 dark:text-white">{{ dashboardService.metrics().totalRevenue | formatNumber:'currency':1 }}</h3>
              </div>
              <!-- Sparkline SVG -->
              <svg class="w-16 h-8 text-indigo-500 shrink-0" viewBox="0 0 100 30">
                <path d="M0,25 Q15,5 30,18 T60,5 T90,20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        }

        <!-- Customers Card -->
        @if (isWidgetVisible('kpi_customers')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between h-40">
            <div class="flex items-start justify-between">
              <div class="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                <span class="material-symbols-outlined">group</span>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                <span class="material-symbols-outlined text-[10px]">arrow_upward</span>
                {{ dashboardService.metrics().customerGrowth | formatNumber:'growth' }}
              </span>
            </div>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <p class="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Customers</p>
                <h3 class="font-outfit text-2xl font-black mt-1 dark:text-white">{{ dashboardService.metrics().totalCustomers | formatNumber:'short':0 }}</h3>
              </div>
              <!-- Sparkline SVG -->
              <svg class="w-16 h-8 text-violet-500 shrink-0" viewBox="0 0 100 30">
                <path d="M0,20 Q20,10 40,25 T80,10 T100,5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        }

        <!-- Orders Card -->
        @if (isWidgetVisible('kpi_orders')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between h-40">
            <div class="flex items-start justify-between">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <span class="material-symbols-outlined">shopping_cart</span>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                <span class="material-symbols-outlined text-[10px]">arrow_upward</span>
                {{ dashboardService.metrics().orderGrowth | formatNumber:'growth' }}
              </span>
            </div>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <p class="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Orders</p>
                <h3 class="font-outfit text-2xl font-black mt-1 dark:text-white">{{ dashboardService.metrics().totalOrders | formatNumber:'short':0 }}</h3>
              </div>
              <!-- Sparkline SVG -->
              <svg class="w-16 h-8 text-emerald-500 shrink-0" viewBox="0 0 100 30">
                <path d="M0,28 Q25,15 50,22 T100,5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        }

        <!-- Monthly Growth Card -->
        @if (isWidgetVisible('kpi_growth')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between h-40">
            <div class="flex items-start justify-between">
              <div class="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <span class="material-symbols-outlined">trending_up</span>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                <span class="material-symbols-outlined text-[10px]">arrow_upward</span>
                +1.4%
              </span>
            </div>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <p class="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Monthly Growth</p>
                <h3 class="font-outfit text-2xl font-black mt-1 dark:text-white">{{ dashboardService.metrics().revenueGrowth | formatNumber:'percentage' }}</h3>
              </div>
              <!-- Sparkline SVG -->
              <svg class="w-16 h-8 text-amber-500 shrink-0" viewBox="0 0 100 30">
                <path d="M0,25 C20,10 40,5 60,15 T100,2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        }

        <!-- Conversion Rate Card -->
        @if (isWidgetVisible('kpi_conversion')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between h-40">
            <div class="flex items-start justify-between">
              <div class="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <span class="material-symbols-outlined">star</span>
              </div>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                <span class="material-symbols-outlined text-[10px]">arrow_upward</span>
                {{ dashboardService.metrics().conversionRateGrowth | formatNumber:'growth' }}
              </span>
            </div>
            <div class="mt-4 flex items-end justify-between">
              <div>
                <p class="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">Conversion Rate</p>
                <h3 class="font-outfit text-2xl font-black mt-1 dark:text-white">{{ dashboardService.metrics().conversionRate | formatNumber:'percentage' }}</h3>
              </div>
              <!-- Sparkline SVG -->
              <svg class="w-16 h-8 text-rose-500 shrink-0" viewBox="0 0 100 30">
                <path d="M0,15 Q30,28 60,10 T100,8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </div>
          </div>
        }
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Revenue Trend (Line Chart) -->
        @if (isWidgetVisible('chart_revenue_trend')) {
          <div appGlassmorphism class="p-6 lg:col-span-2 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-outfit font-bold text-lg dark:text-white">Revenue Performance</h3>
                <p class="text-xs text-slate-400">Monthly gross revenues and subscription aggregates.</p>
              </div>
              <a routerLink="/analytics" class="text-xs text-indigo-500 hover:text-indigo-600 font-semibold flex items-center gap-1 no-print">
                More details <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
              </a>
            </div>
            <div class="h-80 relative">
              <apx-chart
                [series]="revenueTrendSeries()"
                [chart]="lineChartOptions.chart!"
                [xaxis]="lineChartOptions.xaxis!"
                [stroke]="lineChartOptions.stroke!"
                [colors]="lineChartOptions.colors!"
                [tooltip]="lineChartOptions.tooltip!"
                [dataLabels]="lineChartOptions.dataLabels!"
                [grid]="lineChartOptions.grid!"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>
        }

        <!-- Category Distribution (Pie/Donut Chart) -->
        @if (isWidgetVisible('chart_category_distribution')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-outfit font-bold text-lg dark:text-white">Product Mix</h3>
                <p class="text-xs text-slate-400">Revenue split across primary product lines.</p>
              </div>
            </div>
            <div class="h-80 flex items-center justify-center relative">
              <apx-chart
                [series]="donutChartSeries()"
                [chart]="donutChartOptions.chart!"
                [labels]="donutChartLabels()"
                [colors]="donutChartColors()"
                [legend]="donutChartOptions.legend!"
                [stroke]="donutChartOptions.stroke!"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>
        }
      </div>

      <!-- Bottom Grid: Customer Directory & Regional Sales -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Customers Preview Directory (Table) -->
        <div appGlassmorphism class="p-6 lg:col-span-2 flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="font-outfit font-bold text-lg dark:text-white">Recent Customer Accounts</h3>
              <p class="text-xs text-slate-400">Top business partners listed by invoice values.</p>
            </div>
            <a routerLink="/customers" class="text-xs text-indigo-500 hover:text-indigo-600 font-semibold flex items-center gap-1 no-print">
              Manage Customers <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
            </a>
          </div>

          <div class="overflow-x-auto">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Region</th>
                  <th>Status</th>
                  <th class="text-right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                @for (cust of recentCustomers(); track cust.id) {
                  <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td>
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full gradient-indigo-violet flex items-center justify-center text-white font-bold text-xs uppercase">
                          {{ cust.name.slice(0, 2) }}
                        </div>
                        <div>
                          <p class="font-semibold text-xs text-slate-800 dark:text-white">{{ cust.name }}</p>
                          <p class="text-[10px] text-slate-400">{{ cust.email }}</p>
                        </div>
                      </div>
                    </td>
                    <td class="text-xs text-slate-500 dark:text-slate-400">{{ cust.region }}</td>
                    <td>
                      <span [class]="'text-[10px] font-bold px-2 py-0.5 rounded-full ' + 
                        (cust.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 
                         cust.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 
                         'bg-slate-500/10 text-slate-600 dark:text-slate-400')"
                      >
                        {{ cust.status }}
                      </span>
                    </td>
                    <td class="text-right font-semibold text-xs dark:text-white">{{ cust.revenue | formatNumber:'currency':0 }}</td>
                  </tr>
                } @empty {
                  <tr>
                    <td colspan="4" class="text-center py-6 text-xs text-slate-400">No accounts loaded.</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Sales Comparison Chart (Bar Chart) -->
        @if (isWidgetVisible('chart_sales_comparison')) {
          <div appGlassmorphism class="p-6 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-outfit font-bold text-lg dark:text-white">Regional Revenues</h3>
                <p class="text-xs text-slate-400">Gross billing distributions across territories.</p>
              </div>
            </div>
            <div class="h-80 relative">
              <apx-chart
                [series]="barChartSeries()"
                [chart]="barChartOptions.chart!"
                [xaxis]="barChartOptions.xaxis!"
                [colors]="barChartOptions.colors!"
                [dataLabels]="barChartOptions.dataLabels!"
                [tooltip]="barChartOptions.tooltip!"
                [theme]="chartThemeOptions()"
              ></apx-chart>
            </div>
          </div>
        }
      </div>

    </div>
  `,
  styles: [`
    .animate-slide-in {
      animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
  `]
})
export class DashboardComponent {
  protected readonly dashboardService = inject(DashboardService);

  readonly isCustomizerOpen = signal(false);

  // Widget Categories
  readonly kpiWidgets = computed(() => this.dashboardService.widgets().filter(w => w.type === 'card'));
  readonly chartWidgets = computed(() => this.dashboardService.widgets().filter(w => w.type === 'chart'));

  // Get only top 5 customer invoices
  readonly recentCustomers = computed(() => {
    const list = [...this.dashboardService.customers()];
    return list.sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  });

  // Check if widget is visible
  isWidgetVisible(id: string): boolean {
    const w = this.dashboardService.widgets().find(item => item.id === id);
    return w ? w.visible : true;
  }

  // Toggle Visibility
  toggleWidgetVisibility(id: string): void {
    const updated = this.dashboardService.widgets().map(w => {
      if (w.id === id) {
        return { ...w, visible: !w.visible };
      }
      return w;
    });
    this.dashboardService.updateWidgets(updated);
  }

  toggleCustomizer(): void {
    this.isCustomizerOpen.set(!this.isCustomizerOpen());
  }

  resetWidgets(): void {
    const reset = this.dashboardService.widgets().map(w => ({ ...w, visible: true }));
    this.dashboardService.updateWidgets(reset);
    alert('Dashboard widgets layout reset to default!');
  }

  // --- Chart Setup & Configurations ---

  // Dynamic Theme options for ApexCharts
  readonly chartThemeOptions = computed(() => {
    const mode = this.dashboardService.theme();
    return {
      mode: mode as 'light' | 'dark',
      palette: 'palette1'
    };
  });

  // 1. Line Chart: Revenue performance
  readonly revenueTrendSeries = computed(() => {
    const trend = this.dashboardService.revenueTrend();
    return [
      {
        name: 'Gross Revenue',
        data: trend.map(t => t.revenue)
      },
      {
        name: 'Orders Processed',
        data: trend.map(t => t.orders * 80) // Scale orders up for visual comparison
      }
    ];
  });

  readonly lineChartOptions: any = {
    chart: {
      type: 'line',
      height: 300,
      toolbar: { show: false },
      sparkline: { enabled: false },
      animations: { enabled: true, easing: 'easeinout', speed: 800 }
    },
    colors: ['#6366f1', '#10b981'],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      labels: { style: { colors: '#94a3b8' } }
    },
    stroke: { curve: 'smooth', width: [3, 2] },
    dataLabels: { enabled: false },
    grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
    tooltip: { y: { formatter: (val: number, opts?: any) => (opts?.seriesIndex === 0) ? `$${val.toLocaleString()}` : `${Math.round(val / 80)} orders` } }
  };

  // 2. Donut Chart: Sales Mix Categories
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
      height: 300,
      animations: { enabled: true }
    },
    stroke: { show: false },
    legend: {
      position: 'bottom',
      fontSize: '11px',
      labels: { colors: '#94a3b8' }
    }
  };

  // 3. Bar Chart: Regional Sales Comparison
  readonly barChartSeries = computed(() => {
    const regions = this.dashboardService.regionalSalesReport();
    return [
      {
        name: 'Region Revenue',
        data: regions.map(r => r.revenue)
      }
    ];
  });

  readonly barChartOptions: any = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false }
    },
    colors: ['#8b5cf6'],
    dataLabels: { enabled: false },
    xaxis: {
      categories: ['North America', 'Europe', 'Asia', 'South America', 'Oceania'],
      labels: { style: { colors: '#94a3b8' } }
    },
    tooltip: { y: { formatter: (val: number) => `$${val.toLocaleString()}` } }
  };
}
