import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../core/services/dashboard.service';
import { Customer } from '../../core/models/models';
import { GlassmorphismDirective } from '../../shared/directives/glassmorphism.directive';
import { FormatNumberPipe } from '../../shared/pipes/format-number.pipe';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, GlassmorphismDirective, FormatNumberPipe],
  template: `
    <div class="space-y-8">
      
      <!-- Header -->
      <div class="no-print">
        <h2 class="font-outfit text-3xl font-extrabold tracking-tight dark:text-white">Reports Generator</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">Design custom tables, filter rows, select metadata columns, and download structured reports.</p>
      </div>

      <!-- Report Designer Cards Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        <!-- Left: Filters & Columns selector -->
        <div appGlassmorphism class="p-6 [interactive]=false space-y-6 no-print text-slate-800 dark:text-white">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 class="font-outfit font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">settings_applications</span> Designer Settings
            </h3>
          </div>

          <!-- Filters Section -->
          <div class="space-y-4">
            <p class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Report Scope</p>
            
            <div class="flex flex-col gap-1">
              <label class="text-[10px] text-slate-400 font-semibold">Region</label>
              <select 
                [ngModel]="dashboardService.filters().region"
                (ngModelChange)="onRegionChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:outline-none transition-all"
              >
                <option value="All">All Regions</option>
                <option value="North America">North America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="South America">South America</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            <div class="flex flex-col gap-1">
              <label class="text-[10px] text-slate-400 font-semibold">Account Status</label>
              <select 
                [ngModel]="dashboardService.filters().status"
                (ngModelChange)="onStatusChange($event)"
                class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:outline-none transition-all"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <div class="flex flex-col gap-1">
                <label class="text-[10px] text-slate-400 font-semibold">From Date</label>
                <input 
                  type="date"
                  [ngModel]="dashboardService.filters().dateRange.start"
                  (ngModelChange)="onStartDateChange($event)"
                  class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-[10px] dark:text-white focus:outline-none transition-all"
                />
              </div>
              <div class="flex flex-col gap-1">
                <label class="text-[10px] text-slate-400 font-semibold">To Date</label>
                <input 
                  type="date"
                  [ngModel]="dashboardService.filters().dateRange.end"
                  (ngModelChange)="onEndDateChange($event)"
                  class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-[10px] dark:text-white focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <!-- Columns selector section -->
          <div class="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Select Fields</p>
            <div class="space-y-2">
              @for (col of columnsList; track col.key) {
                <label class="flex items-center gap-3 text-xs font-medium cursor-pointer hover:opacity-80">
                  <input 
                    type="checkbox" 
                    [checked]="col.visible()"
                    (change)="toggleColumn(col.key)"
                    class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 bg-transparent"
                  />
                  <span>{{ col.label }}</span>
                </label>
              }
            </div>
          </div>

          <!-- Actions -->
          <div class="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              (click)="exportCSV()"
              class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer transition-colors"
            >
              <span class="material-symbols-outlined text-sm">csv</span> Export CSV Sheet
            </button>
            
            <button 
              (click)="exportPDF()"
              class="w-full py-2.5 gradient-indigo-violet text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 cursor-pointer transition-opacity"
            >
              <span class="material-symbols-outlined text-sm">picture_as_pdf</span> Print / Save PDF
            </button>
          </div>
        </div>

        <!-- Right: Report Preview -->
        <div appGlassmorphism class="lg:col-span-2 p-6 [interactive]=false space-y-6 print-full-width">
          <!-- Preview Header -->
          <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 class="font-outfit font-bold text-lg dark:text-white">Generated Report Preview</h3>
              <p class="text-xs text-slate-400 no-print">Live render of filtered database schema and selection parameters.</p>
              <p class="text-xs text-slate-400 hidden print-block">InsightIQ Custom Enterprise Report Ledger</p>
            </div>
            
            <span class="text-[10px] font-bold px-3 py-1 rounded-full gradient-indigo-violet text-white shadow-sm">
              {{ filteredData().length }} Matches
            </span>
          </div>

          <!-- Report Statistics Row -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800/80">
            <div class="text-center sm:border-r border-slate-200 dark:border-slate-800">
              <span class="text-[10px] font-medium text-slate-400 uppercase">Records Count</span>
              <p class="font-outfit font-black text-sm mt-0.5 dark:text-white">{{ reportSummary().count }}</p>
            </div>
            <div class="text-center sm:border-r border-slate-200 dark:border-slate-800">
              <span class="text-[10px] font-medium text-slate-400 uppercase">Cumulative Billing</span>
              <p class="font-outfit font-black text-sm mt-0.5 dark:text-white">{{ reportSummary().totalRevenue | formatNumber:'currency':0 }}</p>
            </div>
            <div class="text-center sm:border-r border-slate-200 dark:border-slate-800">
              <span class="text-[10px] font-medium text-slate-400 uppercase">Average Ticket</span>
              <p class="font-outfit font-black text-sm mt-0.5 dark:text-white">{{ reportSummary().avgRevenue | formatNumber:'currency':0 }}</p>
            </div>
            <div class="text-center">
              <span class="text-[10px] font-medium text-slate-400 uppercase">Absolute Orders</span>
              <p class="font-outfit font-black text-sm mt-0.5 dark:text-white">{{ reportSummary().totalOrders | formatNumber:'decimal':0 }}</p>
            </div>
          </div>

          <!-- Live Table Preview -->
          <div class="overflow-x-auto">
            <table class="custom-table w-full">
              <thead>
                <tr>
                  @for (col of activeColumns(); track col.key) {
                    <th>{{ col.label }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of filteredData(); track row.id) {
                  <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    @for (col of activeColumns(); track col.key) {
                      <td class="text-xs">
                        @if (col.key === 'id') {
                          <span class="font-mono text-slate-500">{{ row.id }}</span>
                        } @else if (col.key === 'name') {
                          <span class="font-bold dark:text-white">{{ row.name }}</span>
                        } @else if (col.key === 'revenue') {
                          <span class="font-semibold">{{ row.revenue | formatNumber:'currency':0 }}</span>
                        } @else if (col.key === 'orders') {
                          <span>{{ row.orders }}</span>
                        } @else if (col.key === 'status') {
                          <span [class]="'text-[10px] font-bold px-2 py-0.5 rounded-full ' + 
                            (row.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 
                             row.status === 'Pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-slate-500/10 text-slate-600')"
                          >
                            {{ row.status }}
                          </span>
                        } @else {
                          <span>{{ row[col.key] }}</span>
                        }
                      </td>
                    }
                  </tr>
                } @empty {
                  <tr>
                    <td [attr.colspan]="activeColumns().length" class="text-center py-12 text-slate-400 text-sm">
                      No matching records fit the chosen scope boundaries.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  `
})
export class ReportsComponent {
  protected readonly dashboardService = inject(DashboardService);

  // Column checkboxes
  readonly columnsList = [
    { key: 'id' as keyof Customer, label: 'Customer ID', visible: signal(true) },
    { key: 'name' as keyof Customer, label: 'Partner Name', visible: signal(true) },
    { key: 'email' as keyof Customer, label: 'Billing Email', visible: signal(false) },
    { key: 'region' as keyof Customer, label: 'Region', visible: signal(true) },
    { key: 'revenue' as keyof Customer, label: 'Revenue (USD)', visible: signal(true) },
    { key: 'orders' as keyof Customer, label: 'Orders Count', visible: signal(true) },
    { key: 'status' as keyof Customer, label: 'Account Status', visible: signal(true) },
    { key: 'joinDate' as keyof Customer, label: 'Onboarding Date', visible: signal(false) }
  ];

  // Active columns
  readonly activeColumns = computed(() => this.columnsList.filter(col => col.visible()));

  // Filtered dataset
  readonly filteredData = computed(() => this.dashboardService.filteredCustomers());

  // Report aggregates summary
  readonly reportSummary = computed(() => {
    const data = this.filteredData();
    const count = data.length;
    const totalRevenue = data.reduce((sum, c) => sum + c.revenue, 0);
    const avgRevenue = count > 0 ? totalRevenue / count : 0;
    const totalOrders = data.reduce((sum, c) => sum + c.orders, 0);

    return {
      count,
      totalRevenue,
      avgRevenue,
      totalOrders
    };
  });

  // Filter setters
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

  toggleColumn(key: keyof Customer): void {
    const col = this.columnsList.find(c => c.key === key);
    if (col) {
      col.visible.set(!col.visible());
    }
  }

  // Programmatic CSV sheet builder
  exportCSV(): void {
    const data = this.filteredData();
    if (data.length === 0) {
      alert('No data available to export.');
      return;
    }

    const columns = this.activeColumns();
    // Headers row
    const headers = columns.map(c => `"${c.label}"`).join(',');
    
    // Data rows
    const rows = data.map(row => {
      return columns.map(col => {
        let val = row[col.key];
        // Escape quotes
        if (typeof val === 'string') {
          val = `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      }).join(',');
    });

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // Client-side download link
    const link = document.createElement('a');
    const today = new Date().toISOString().split('T')[0];
    link.href = url;
    link.setAttribute('download', `InsightIQ_Customer_Report_${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Print PDF Trigger
  exportPDF(): void {
    window.print();
  }
}
