import { Component, signal, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { DashboardService } from '../../core/services/dashboard.service';
import { Customer } from '../../core/models/models';
import { GlassmorphismDirective } from '../../shared/directives/glassmorphism.directive';
import { FormatNumberPipe } from '../../shared/pipes/format-number.pipe';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, GlassmorphismDirective, FormatNumberPipe],
  template: `
    <div class="space-y-8">
      
      <!-- Page Title and CTA -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="font-outfit text-3xl font-extrabold tracking-tight dark:text-white">Customer Database</h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">View billing profiles, transaction counts, status ledgers, and geographical regions.</p>
        </div>
        <button 
          (click)="openAddModal()"
          class="px-4 py-2.5 gradient-indigo-violet text-white text-xs font-semibold rounded-xl hover:opacity-90 flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
        >
          <span class="material-symbols-outlined text-sm">person_add</span> Add New Partner
        </button>
      </div>

      <!-- Search & Filters Bar -->
      <div appGlassmorphism class="p-4 [interactive]=false">
        <div class="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          
          <!-- Search box -->
          <div class="relative flex-1 max-w-md">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input 
              type="text" 
              placeholder="Search by name, email, ID..." 
              [ngModel]="dashboardService.filters().search"
              (ngModelChange)="onSearchChange($event)"
              class="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl text-xs dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
            />
          </div>

          <!-- Select filters -->
          <div class="flex flex-wrap items-center gap-3">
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

            @if (hasActiveFilters()) {
              <button 
                (click)="clearFilters()"
                class="px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl text-xs text-slate-500 dark:text-slate-400 font-semibold cursor-pointer"
              >
                Clear Filters
              </button>
            }
          </div>

        </div>
      </div>

      <!-- Customer Table Container -->
      <div appGlassmorphism class="[interactive]=false overflow-hidden">
        <div class="overflow-x-auto">
          <table class="custom-table">
            <thead>
              <tr class="select-none">
                <th (click)="toggleSort('id')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    ID
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('id') }}</span>
                  </div>
                </th>
                <th (click)="toggleSort('name')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    Partner Name
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('name') }}</span>
                  </div>
                </th>
                <th (click)="toggleSort('region')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    Region
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('region') }}</span>
                  </div>
                </th>
                <th (click)="toggleSort('revenue')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    Revenue
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('revenue') }}</span>
                  </div>
                </th>
                <th (click)="toggleSort('orders')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    Orders
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('orders') }}</span>
                  </div>
                </th>
                <th (click)="toggleSort('status')" class="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/10">
                  <div class="flex items-center gap-1">
                    Status
                    <span class="material-symbols-outlined text-xs">{{ getSortIcon('status') }}</span>
                  </div>
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (cust of paginatedCustomers(); track cust.id) {
                <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                  <td class="font-mono text-xs text-slate-500 dark:text-slate-400">{{ cust.id }}</td>
                  <td>
                    <div class="flex items-center gap-3">
                      <div class="w-9 h-9 rounded-xl gradient-indigo-violet flex items-center justify-center text-white font-bold text-sm uppercase">
                        {{ cust.name.slice(0, 2) }}
                      </div>
                      <div>
                        <p class="font-bold text-sm dark:text-white">{{ cust.name }}</p>
                        <p class="text-xs text-slate-400">{{ cust.email }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="text-xs text-slate-600 dark:text-slate-300">{{ cust.region }}</td>
                  <td class="font-semibold text-sm dark:text-white">{{ cust.revenue | formatNumber:'currency':0 }}</td>
                  <td class="text-sm text-slate-600 dark:text-slate-300">{{ cust.orders }}</td>
                  <td>
                    <span [class]="'text-[10px] font-bold px-2 py-0.5 rounded-full ' + 
                      (cust.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 
                       cust.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 
                       'bg-slate-500/10 text-slate-600 dark:text-slate-400')"
                    >
                      {{ cust.status }}
                    </span>
                  </td>
                  <td>
                    <div class="flex items-center gap-2">
                      <button 
                        (click)="openEditModal(cust)" 
                        class="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        title="Edit Customer"
                      >
                        <span class="material-symbols-outlined text-sm">edit</span>
                      </button>
                      <button 
                        (click)="deleteCustomer(cust)" 
                        class="p-1.5 hover:bg-rose-500/10 rounded-lg text-slate-500 hover:text-rose-500 transition-colors"
                        title="Delete Customer"
                      >
                        <span class="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="text-center py-12 text-slate-400 text-sm">
                    No matching customer records found.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Table Footer / Pagination -->
        <div class="px-6 py-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 text-xs">
          <span class="text-slate-400">
            Showing {{ startIndex() }} to {{ endIndex() }} of {{ totalCount() }} accounts
          </span>

          <div class="flex items-center gap-2">
            <button 
              [disabled]="currentPage() === 1"
              (click)="prevPage()"
              class="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <span class="material-symbols-outlined text-xs flex">chevron_left</span>
            </button>
            
            <div class="flex items-center gap-1">
              @for (page of pageNumbers(); track page) {
                <button 
                  (click)="setPage(page)"
                  [class]="'w-8 h-8 rounded-lg font-semibold transition-all ' + 
                    (currentPage() === page ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' : 
                     'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400')"
                >
                  {{ page }}
                </button>
              }
            </div>

            <button 
              [disabled]="currentPage() === totalPages() || totalPages() === 0"
              (click)="nextPage()"
              class="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <span class="material-symbols-outlined text-xs flex">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Add/Edit Reactive Dialog Modal -->
      @if (isModalOpen()) {
        <div class="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 flex items-center justify-center p-4">
          <div 
            appGlassmorphism 
            [interactive]="false"
            class="w-full max-w-lg p-6 shadow-2xl animate-modal border border-white/20 dark:border-slate-800/80 text-slate-800 dark:text-white"
          >
            <!-- Modal Header -->
            <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-5">
              <h3 class="font-outfit font-bold text-lg">
                {{ modalMode() === 'add' ? 'Add New Customer Partner' : 'Modify Partner Details' }}
              </h3>
              <button (click)="closeModal()" class="text-slate-400 hover:text-slate-600">
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>

            <!-- Modal Form -->
            <form [formGroup]="customerForm" (ngSubmit)="onSubmit()" class="space-y-4 text-xs">
              
              <!-- Name -->
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-400">Partner Business Name</label>
                <input 
                  type="text" 
                  formControlName="name"
                  placeholder="Acme Corp" 
                  class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
                @if (customerForm.get('name')?.touched && customerForm.get('name')?.invalid) {
                  <span class="text-rose-500 font-medium text-[10px]">Name is required (at least 3 characters)</span>
                }
              </div>

              <!-- Email -->
              <div class="flex flex-col gap-1">
                <label class="font-semibold text-slate-400">Billing Email Address</label>
                <input 
                  type="email" 
                  formControlName="email"
                  placeholder="finance&#64;acme.com" 
                  class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
                @if (customerForm.get('email')?.touched && customerForm.get('email')?.invalid) {
                  <span class="text-rose-500 font-medium text-[10px]">A valid billing email is required</span>
                }
              </div>

              <!-- Region and Status (Two columns) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-400">Region</label>
                  <select 
                    formControlName="region"
                    class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                  >
                    <option value="North America">North America</option>
                    <option value="Europe">Europe</option>
                    <option value="Asia">Asia</option>
                    <option value="South America">South America</option>
                    <option value="Oceania">Oceania</option>
                  </select>
                </div>

                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-400">Account Status</label>
                  <select 
                    formControlName="status"
                    class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <!-- Revenue and Orders (Two columns) -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-400">Revenue (USD)</label>
                  <input 
                    type="number" 
                    formControlName="revenue"
                    placeholder="45000" 
                    class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                  />
                  @if (customerForm.get('revenue')?.touched && customerForm.get('revenue')?.invalid) {
                    <span class="text-rose-500 font-medium text-[10px]">Revenue must be 0 or greater</span>
                  }
                </div>

                <div class="flex flex-col gap-1">
                  <label class="font-semibold text-slate-400">Completed Orders</label>
                  <input 
                    type="number" 
                    formControlName="orders"
                    placeholder="12" 
                    class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                  />
                  @if (customerForm.get('orders')?.touched && customerForm.get('orders')?.invalid) {
                    <span class="text-rose-500 font-medium text-[10px]">Orders must be 0 or greater</span>
                  }
                </div>
              </div>

              <!-- Join Date -->
              <div class="flex flex-col gap-1 pb-2">
                <label class="font-semibold text-slate-400">Onboarding Date</label>
                <input 
                  type="date" 
                  formControlName="joinDate"
                  class="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-none rounded-xl dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>

              <!-- Action buttons -->
              <div class="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button 
                  type="button" 
                  (click)="closeModal()"
                  class="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-900/60 dark:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  [disabled]="customerForm.invalid"
                  class="px-4 py-2 gradient-indigo-violet text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                >
                  Save Partner
                </button>
              </div>

            </form>
          </div>
        </div>
      }

    </div>
  `,
  styles: [`
    .animate-modal {
      animation: modalScale 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes modalScale {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `]
})
export class CustomersComponent implements OnInit {
  protected readonly dashboardService = inject(DashboardService);

  // Pagination state
  readonly currentPage = signal(1);
  readonly pageSize = 7;

  // Modal State
  readonly isModalOpen = signal(false);
  readonly modalMode = signal<'add' | 'edit'>('add');
  private editingCustomerId: string | null = null;

  // Reactive Form
  customerForm!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  initForm(customer?: Customer): void {
    const today = new Date().toISOString().split('T')[0];
    this.customerForm = new FormGroup({
      name: new FormControl(customer?.name || '', [Validators.required, Validators.minLength(3)]),
      email: new FormControl(customer?.email || '', [Validators.required, Validators.email]),
      region: new FormControl(customer?.region || 'North America'),
      status: new FormControl(customer?.status || 'Active'),
      revenue: new FormControl(customer?.revenue !== undefined ? customer.revenue : 0, [Validators.required, Validators.min(0)]),
      orders: new FormControl(customer?.orders !== undefined ? customer.orders : 0, [Validators.required, Validators.min(0)]),
      joinDate: new FormControl(customer?.joinDate || today, [Validators.required])
    });
  }

  // --- Filtering Handlers ---
  onSearchChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, search: val }));
    this.currentPage.set(1);
  }

  onRegionChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, region: val }));
    this.currentPage.set(1);
  }

  onStatusChange(val: string): void {
    this.dashboardService.filters.update(f => ({ ...f, status: val }));
    this.currentPage.set(1);
  }

  hasActiveFilters(): boolean {
    const f = this.dashboardService.filters();
    return f.search !== '' || f.region !== 'All' || f.status !== 'All';
  }

  clearFilters(): void {
    this.dashboardService.filters.set({
      search: '',
      region: 'All',
      status: 'All',
      dateRange: { start: '', end: '' }
    });
    this.currentPage.set(1);
  }

  // --- Sorting Utilities ---
  toggleSort(field: keyof Customer): void {
    const currentField = this.dashboardService.sortField();
    const currentDir = this.dashboardService.sortDirection();

    if (currentField === field) {
      this.dashboardService.sortDirection.set(currentDir === 'asc' ? 'desc' : 'asc');
    } else {
      this.dashboardService.sortField.set(field);
      this.dashboardService.sortDirection.set('asc');
    }
    this.currentPage.set(1);
  }

  getSortIcon(field: keyof Customer): string {
    const currentField = this.dashboardService.sortField();
    const currentDir = this.dashboardService.sortDirection();

    if (currentField !== field) return 'unfold_more';
    return currentDir === 'asc' ? 'arrow_upward' : 'arrow_downward';
  }

  // --- Pagination Computations ---
  readonly totalCount = computed(() => this.dashboardService.filteredCustomers().length);
  readonly totalPages = computed(() => Math.ceil(this.totalCount() / this.pageSize));
  readonly startIndex = computed(() => this.totalCount() === 0 ? 0 : (this.currentPage() - 1) * this.pageSize + 1);
  readonly endIndex = computed(() => Math.min(this.currentPage() * this.pageSize, this.totalCount()));

  readonly paginatedCustomers = computed(() => {
    const list = this.dashboardService.filteredCustomers();
    const start = (this.currentPage() - 1) * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  readonly pageNumbers = computed(() => {
    const pages = this.totalPages();
    const arr: number[] = [];
    for (let i = 1; i <= pages; i++) arr.push(i);
    return arr;
  });

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  setPage(page: number): void {
    this.currentPage.set(page);
  }

  // --- CRUD Modal Operations ---
  openAddModal(): void {
    this.modalMode.set('add');
    this.editingCustomerId = null;
    this.initForm();
    this.isModalOpen.set(true);
  }

  openEditModal(customer: Customer): void {
    this.modalMode.set('edit');
    this.editingCustomerId = customer.id;
    this.initForm(customer);
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  onSubmit(): void {
    if (this.customerForm.invalid) return;

    const formVal = this.customerForm.value;

    if (this.modalMode() === 'add') {
      // Generate a new ID based on current length + timestamp
      const newId = `C-${String(this.dashboardService.customers().length + 1).padStart(3, '0')}`;
      const newCustomer: Customer = {
        id: newId,
        name: formVal.name,
        email: formVal.email,
        region: formVal.region,
        status: formVal.status,
        revenue: Number(formVal.revenue),
        orders: Number(formVal.orders),
        joinDate: formVal.joinDate
      };
      this.dashboardService.addCustomer(newCustomer);
    } else {
      if (this.editingCustomerId) {
        const updatedCustomer: Customer = {
          id: this.editingCustomerId,
          name: formVal.name,
          email: formVal.email,
          region: formVal.region,
          status: formVal.status,
          revenue: Number(formVal.revenue),
          orders: Number(formVal.orders),
          joinDate: formVal.joinDate
        };
        this.dashboardService.updateCustomer(updatedCustomer);
      }
    }

    this.isModalOpen.set(false);
  }

  deleteCustomer(customer: Customer): void {
    if (confirm(`Are you sure you want to delete "${customer.name}"? This action cannot be undone.`)) {
      this.dashboardService.deleteCustomer(customer.id);
      // Adjust page if deletion results in empty page
      if (this.paginatedCustomers().length === 0 && this.currentPage() > 1) {
        this.currentPage.update(p => p - 1);
      }
    }
  }
}
