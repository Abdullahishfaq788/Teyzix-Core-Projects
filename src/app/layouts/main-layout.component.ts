import { Component, signal, OnInit, OnDestroy, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { DashboardService } from '../core/services/dashboard.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      <!-- Sidebar Desktop -->
      <aside 
        [class]="'fixed top-0 bottom-0 left-0 z-20 flex flex-col justify-between py-6 glass-sidebar transition-all duration-300 hidden md:flex ' + 
          (isSidebarCollapsed() ? 'w-20' : 'w-64')"
      >
        <div>
          <!-- Logo Section -->
          <div class="px-6 flex items-center justify-between">
            <div class="flex items-center gap-3" [class.justify-center]="isSidebarCollapsed()">
              <div class="w-10 h-10 rounded-xl gradient-indigo-violet flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30">
                I
              </div>
              @if (!isSidebarCollapsed()) {
                <span class="font-outfit font-bold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-indigo-200 bg-clip-text text-transparent">
                  InsightIQ
                </span>
              }
            </div>
          </div>

          <!-- Nav Items -->
          <nav class="mt-10 px-3 space-y-1">
            @for (item of navItems; track item.route) {
              <a 
                [routerLink]="item.route"
                routerLinkActive="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                class="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-slate-100 dark:hover:bg-slate-900/60"
                [title]="item.label"
              >
                <span class="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {{ item.icon }}
                </span>
                @if (!isSidebarCollapsed()) {
                  <span class="text-sm font-medium">{{ item.label }}</span>
                }
              </a>
            }
          </nav>
        </div>

        <!-- Sidebar Footer -->
        <div class="px-4">
          <button 
            (click)="toggleSidebar()"
            class="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-500 dark:text-slate-400 transition-all"
            [class.justify-center]="isSidebarCollapsed()"
          >
            <span class="material-symbols-outlined">
              {{ isSidebarCollapsed() ? 'chevron_right' : 'chevron_left' }}
            </span>
            @if (!isSidebarCollapsed()) {
              <span class="text-sm font-medium">Collapse Menu</span>
            }
          </button>
        </div>
      </aside>

      <!-- Sidebar Mobile Drawer Backdrop -->
      @if (isMobileOpen()) {
        <div 
          (click)="toggleMobileDrawer()" 
          class="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 md:hidden transition-all duration-300"
        ></div>
      }

      <!-- Sidebar Mobile Drawer -->
      <aside 
        [class]="'fixed top-0 bottom-0 left-0 z-40 w-64 flex flex-col justify-between py-6 glass-sidebar md:hidden transition-transform duration-300 ' + 
          (isMobileOpen() ? 'translate-x-0' : '-translate-x-full')"
      >
        <div>
          <!-- Logo Section -->
          <div class="px-6 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl gradient-indigo-violet flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30">
                I
              </div>
              <span class="font-outfit font-bold text-xl tracking-tight dark:text-white">
                InsightIQ
              </span>
            </div>
            <button 
              (click)="toggleMobileDrawer()" 
              class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <span class="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          <!-- Nav Items -->
          <nav class="mt-10 px-3 space-y-1">
            @for (item of navItems; track item.route) {
              <a 
                [routerLink]="item.route"
                (click)="isMobileOpen.set(false)"
                routerLinkActive="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                class="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-slate-100 dark:hover:bg-slate-900/60"
              >
                <span class="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {{ item.icon }}
                </span>
                <span class="text-sm font-medium">{{ item.label }}</span>
              </a>
            }
          </nav>
        </div>
      </aside>

      <!-- Main Panel Wrapper -->
      <div 
        [class]="'flex-1 flex flex-col min-h-screen transition-all duration-300 ' + 
          (isSidebarCollapsed() ? 'md:pl-20' : 'md:pl-64')"
      >
        <!-- Header Section -->
        <header class="sticky top-0 z-10 glass-header px-4 md:px-8 py-4 flex items-center justify-between gap-4 no-print">
          
          <!-- Left side: Mobile Toggle & Title -->
          <div class="flex items-center gap-4">
            <button 
              (click)="toggleMobileDrawer()" 
              class="md:hidden w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300"
            >
              <span class="material-symbols-outlined">menu</span>
            </button>
            <div class="hidden sm:block">
              <p class="text-xs font-semibold uppercase text-slate-400 dark:text-slate-500 tracking-wider">Enterprise Analytics</p>
              <h1 class="font-outfit text-xl font-bold dark:text-white">Workspace</h1>
            </div>
          </div>

          <!-- Search bar (Linked to Signals filter) -->
          <div class="flex-1 max-w-md relative hidden md:block">
            <span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
              search
            </span>
            <input 
              type="text" 
              placeholder="Search customers, emails, ID..." 
              [value]="dashboardService.filters().search"
              (input)="onSearchInput($event)"
              class="w-full pl-11 pr-4 py-2 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 focus:bg-white dark:focus:bg-slate-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
            />
          </div>

          <!-- Right side operations -->
          <div class="flex items-center gap-2 md:gap-4">
            
            <!-- Real-time Time & Date -->
            <div class="hidden lg:flex flex-col items-end px-3 py-1 border-r border-slate-200 dark:border-slate-800/80 mr-2 text-right">
              <span class="text-sm font-semibold dark:text-white">{{ currentTime() }}</span>
              <span class="text-[10px] text-slate-400 dark:text-slate-500">{{ currentDate() }}</span>
            </div>

            <!-- Dark / Light Theme Toggle -->
            <button 
              (click)="dashboardService.toggleTheme()" 
              class="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              <span class="material-symbols-outlined">
                {{ dashboardService.theme() === 'light' ? 'dark_mode' : 'light_mode' }}
              </span>
            </button>

            <!-- Notifications Icon and Panel -->
            <div class="relative">
              <button 
                (click)="toggleNotifications()"
                class="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300 transition-colors"
              >
                <span class="material-symbols-outlined">notifications</span>
                <span class="absolute top-2 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950"></span>
              </button>

              @if (isNotificationsOpen()) {
                <div class="absolute right-0 mt-2 w-80 glass-card p-4 z-30 shadow-2xl animate-fade-in border border-slate-200/50 dark:border-slate-800/50">
                  <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
                    <span class="font-outfit font-bold text-sm dark:text-white">Notifications</span>
                    <button (click)="clearNotifications()" class="text-xs text-indigo-500 hover:text-indigo-600 font-medium">Clear all</button>
                  </div>
                  <div class="space-y-3 max-h-60 overflow-y-auto">
                    @for (notif of notifications(); track notif.id) {
                      <div class="flex gap-3 text-xs p-2 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 rounded-lg transition-colors">
                        <div class="w-8 h-8 rounded-full gradient-indigo-violet flex items-center justify-center text-white shrink-0">
                          <span class="material-symbols-outlined text-sm">{{ notif.icon }}</span>
                        </div>
                        <div>
                          <p class="font-medium text-slate-700 dark:text-slate-300">{{ notif.text }}</p>
                          <span class="text-[10px] text-slate-400 dark:text-slate-500">{{ notif.time }}</span>
                        </div>
                      </div>
                    } @empty {
                      <p class="text-xs text-slate-400 text-center py-6">No new notifications</p>
                    }
                  </div>
                </div>
              }
            </div>

            <!-- Profile Dropdown -->
            <div class="relative">
              <button 
                (click)="toggleProfile()"
                class="flex items-center gap-2 p-1 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-colors"
              >
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                  alt="User avatar" 
                  class="w-8 h-8 rounded-lg object-cover"
                />
                <span class="material-symbols-outlined text-slate-400 dark:text-slate-500 text-sm pr-1 hidden sm:inline">keyboard_arrow_down</span>
              </button>

              @if (isProfileOpen()) {
                <div class="absolute right-0 mt-2 w-56 glass-card p-2 z-30 shadow-2xl border border-slate-200/50 dark:border-slate-800/50">
                  <div class="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <p class="text-xs font-semibold text-slate-400 dark:text-slate-500">Logged in as</p>
                    <p class="text-sm font-bold truncate dark:text-white">Sophia Martinez</p>
                    <p class="text-[10px] text-slate-400 truncate">s.martinez&#64;insightiq.com</p>
                  </div>
                  <button 
                    routerLink="/settings"
                    (click)="isProfileOpen.set(false)"
                    class="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                  >
                    <span class="material-symbols-outlined text-base">settings</span> Settings
                  </button>
                  <button 
                    (click)="resetDatabase()" 
                    class="w-full text-left px-3 py-2 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10 flex items-center gap-2"
                  >
                    <span class="material-symbols-outlined text-base">restart_alt</span> Reset Database
                  </button>
                </div>
              }
            </div>

          </div>
        </header>

        <!-- Dynamic Content Router Outlet -->
        <main class="flex-1 p-4 md:p-8 overflow-x-hidden print-full-width">
          <router-outlet></router-outlet>
        </main>
      </div>

    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    .animate-fade-in {
      animation: fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class MainLayoutComponent implements OnInit, OnDestroy {
  protected readonly dashboardService = inject(DashboardService);

  readonly isSidebarCollapsed = signal(false);
  readonly isMobileOpen = signal(false);
  readonly isNotificationsOpen = signal(false);
  readonly isProfileOpen = signal(false);

  // Time signals
  readonly currentTime = signal('');
  readonly currentDate = signal('');
  private timeInterval: any;

  readonly navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'grid_view' },
    { label: 'Analytics', route: '/analytics', icon: 'insights' },
    { label: 'Reports', route: '/reports', icon: 'description' },
    { label: 'Customers', route: '/customers', icon: 'group' },
    { label: 'Settings', route: '/settings', icon: 'settings' }
  ];

  readonly notifications = signal([
    { id: '1', icon: 'add_shopping_cart', text: 'New customer "Veer Group" added.', time: '10 mins ago' },
    { id: '2', icon: 'payments', text: 'Revenue target for Q2 exceeded by 8%.', time: '2 hours ago' },
    { id: '3', icon: 'campaign', text: 'System update completed successfully.', time: 'Yesterday' }
  ]);

  ngOnInit(): void {
    this.updateClock();
    // Clock interval running only on the browser to avoid server intervals
    if (typeof window !== 'undefined') {
      this.timeInterval = setInterval(() => {
        this.updateClock();
      }, 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.timeInterval) {
      clearInterval(this.timeInterval);
    }
  }

  private updateClock(): void {
    const now = new Date();
    this.currentTime.set(now.toLocaleTimeString('en-US', { hour12: false }));
    this.currentDate.set(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed.set(!this.isSidebarCollapsed());
  }

  toggleMobileDrawer(): void {
    this.isMobileOpen.set(!this.isMobileOpen());
  }

  toggleNotifications(): void {
    this.isNotificationsOpen.set(!this.isNotificationsOpen());
    this.isProfileOpen.set(false);
  }

  toggleProfile(): void {
    this.isProfileOpen.set(!this.isProfileOpen());
    this.isNotificationsOpen.set(false);
  }

  clearNotifications(): void {
    this.notifications.set([]);
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.dashboardService.filters.update(f => ({ ...f, search: input.value }));
  }

  resetDatabase(): void {
    if (confirm('Are you sure you want to reset the database? All custom customer updates will be lost.')) {
      this.dashboardService.resetDatabase();
      this.isProfileOpen.set(false);
      alert('Database reset successfully!');
    }
  }
}
