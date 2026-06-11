import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../core/services/dashboard.service';
import { GlassmorphismDirective } from '../../shared/directives/glassmorphism.directive';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, GlassmorphismDirective],
  template: `
    <div class="space-y-8">
      
      <!-- Page Header -->
      <div>
        <h2 class="font-outfit text-3xl font-extrabold tracking-tight dark:text-white">Workspace Settings</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">Configure theme preferences, dashboard widget visibility, and administrative database tables.</p>
      </div>

      <!-- Settings Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-800 dark:text-white">
        
        <!-- Card 1: Theme Settings -->
        <div appGlassmorphism class="p-6 [interactive]=false space-y-6">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <span class="material-symbols-outlined text-indigo-500 text-lg">palette</span>
            <h3 class="font-outfit font-bold text-base">Visual Appearance</h3>
          </div>

          <p class="text-xs text-slate-400">Choose your workspace display appearance preference. The selection is synchronized in LocalStorage.</p>
          
          <div class="grid grid-cols-2 gap-4">
            <!-- Light mode card -->
            <button 
              (click)="setTheme('light')"
              [class]="'p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ' + 
                (dashboardService.theme() === 'light' ? 
                 'border-indigo-600 bg-indigo-500/5 ring-2 ring-indigo-500/20' : 
                 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/60')"
            >
              <span class="material-symbols-outlined text-slate-400" [class.text-indigo-600]="dashboardService.theme() === 'light'">light_mode</span>
              <span class="text-xs font-bold dark:text-white">Light Appearance</span>
            </button>

            <!-- Dark mode card -->
            <button 
              (click)="setTheme('dark')"
              [class]="'p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all cursor-pointer ' + 
                (dashboardService.theme() === 'dark' ? 
                 'border-indigo-600 bg-indigo-500/5 ring-2 ring-indigo-500/20' : 
                 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/60')"
            >
              <span class="material-symbols-outlined text-slate-400" [class.text-indigo-400]="dashboardService.theme() === 'dark'">dark_mode</span>
              <span class="text-xs font-bold dark:text-white">Dark Appearance</span>
            </button>
          </div>
        </div>

        <!-- Card 2: Administrative Control -->
        <div appGlassmorphism class="p-6 [interactive]=false space-y-6">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <span class="material-symbols-outlined text-rose-500 text-lg">admin_panel_settings</span>
            <h3 class="font-outfit font-bold text-base">Administrative Operations</h3>
          </div>

          <p class="text-xs text-slate-400">Perform maintenance functions on your browser local store database. These actions are immediate.</p>
          
          <div class="space-y-4">
            <div class="p-4 bg-rose-500/5 rounded-2xl border border-rose-500/10 flex items-center justify-between gap-4">
              <div>
                <h4 class="text-xs font-bold text-rose-600 dark:text-rose-400">Reset Local Database</h4>
                <p class="text-[10px] text-slate-400 mt-1">Deletes all current customer profiles, billing data, and re-seeds with defaults.</p>
              </div>
              <button 
                (click)="resetDatabase()"
                class="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-rose-500/20 transition-all shrink-0 cursor-pointer"
              >
                Clear & Reset
              </button>
            </div>

            <div class="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 flex items-center justify-between gap-4">
              <div>
                <h4 class="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-outfit">Simulate Random Transaction</h4>
                <p class="text-[10px] text-slate-400 mt-1">Injects a random mock business account to simulate real-time metrics updates.</p>
              </div>
              <button 
                (click)="injectRandomCustomer()"
                class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-500/20 transition-all shrink-0 cursor-pointer"
              >
                Inject Account
              </button>
            </div>
          </div>
        </div>

        <!-- Card 3: Dashboard Layout Configuration -->
        <div appGlassmorphism class="p-6 [interactive]=false space-y-6 md:col-span-2">
          <div class="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
            <span class="material-symbols-outlined text-indigo-500 text-lg">tune</span>
            <h3 class="font-outfit font-bold text-base">Dashboard Layout Customization</h3>
          </div>

          <p class="text-xs text-slate-400">Toggle the visibility of specific cards and charts displayed on your home viewport.</p>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            @for (widget of dashboardService.widgets(); track widget.id) {
              <div class="p-4 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div [class]="'w-8 h-8 rounded-lg flex items-center justify-center ' + 
                    (widget.type === 'card' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'bg-violet-500/10 text-violet-600 dark:text-violet-400')"
                  >
                    <span class="material-symbols-outlined text-sm">
                      {{ widget.type === 'card' ? 'dock_to_bottom' : 'bar_chart' }}
                    </span>
                  </div>
                  <div>
                    <h4 class="text-xs font-bold dark:text-white">{{ widget.name }}</h4>
                    <span class="text-[9px] text-slate-400 uppercase tracking-wide">{{ widget.type }} widget</span>
                  </div>
                </div>

                <label class="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    [checked]="widget.visible" 
                    (change)="toggleWidget(widget.id)"
                    class="sr-only peer"
                  />
                  <div class="w-9 h-5 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-4 after:w-4 after:transition-all dark:border-slate-600 peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            }
          </div>
        </div>

      </div>

    </div>
  `,
  styles: [
    `
    /* Custom simple toggle switch slider */
    .after\\:content-\\[\\'\\'\\]::after {
      content: '';
    }
    .after\\:top-\\[2px\\]::after {
      top: 2px;
    }
    .after\\:left-\\[2px\\]::after {
      left: 2px;
    }
    .after\\:bg-white::after {
      background-color: white;
    }
    .after\\:border-slate-300::after {
      border-color: #cbd5e1;
    }
    .after\\:border::after {
      border-width: 1px;
    }
    .after\\:rounded-full::after {
      border-radius: 9999px;
    }
    .after\\:height-4::after {
      height: 16px;
    }
    .after\\:w-4::after {
      width: 16px;
    }
    .after\\:transition-all::after {
      transition: all 0.2s;
    }
    .peer-checked\\:after\\:translate-x-full:checked + div::after {
      transform: translateX(100%);
    }
    `
  ]
})
export class SettingsComponent {
  protected readonly dashboardService = inject(DashboardService);

  setTheme(theme: 'light' | 'dark'): void {
    if (this.dashboardService.theme() !== theme) {
      this.dashboardService.toggleTheme();
    }
  }

  toggleWidget(id: string): void {
    const updated = this.dashboardService.widgets().map(w => {
      if (w.id === id) {
        return { ...w, visible: !w.visible };
      }
      return w;
    });
    this.dashboardService.updateWidgets(updated);
  }

  resetDatabase(): void {
    if (confirm('Are you sure you want to restore the default seed database? All customized updates will be lost.')) {
      this.dashboardService.resetDatabase();
      alert('Database restored successfully!');
    }
  }

  // Inject a mock business account into the ledger
  injectRandomCustomer(): void {
    const names = [
      'Gringotts Bank', 'Daily Planet', 'Oscorp Corp', 'Sherlock Consulting', 'Tyrell Bio',
      'Central Perk', 'Dharma Initiative', 'Cyberdyne Systems', 'Weyland-Yutani', 'Wonka Factory'
    ];
    const regions: ('North America' | 'Europe' | 'Asia' | 'South America' | 'Oceania')[] = [
      'North America', 'Europe', 'Asia', 'South America', 'Oceania'
    ];
    const statuses: ('Active' | 'Inactive' | 'Pending')[] = ['Active', 'Pending', 'Inactive'];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomRegion = regions[Math.floor(Math.random() * regions.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    const randomRevenue = Math.round(15000 + Math.random() * 120000);
    const randomOrders = Math.round(5 + Math.random() * 60);
    
    // Generate new ID
    const newId = `C-${String(this.dashboardService.customers().length + 1).padStart(3, '0')}`;
    const cleanEmail = `${randomName.toLowerCase().replace(/[^a-z0-9]/g, '')}@example.com`;
    const today = new Date().toISOString().split('T')[0];

    const customer: any = {
      id: newId,
      name: randomName,
      email: cleanEmail,
      region: randomRegion,
      revenue: randomRevenue,
      orders: randomOrders,
      status: randomStatus,
      joinDate: today
    };

    this.dashboardService.addCustomer(customer);
    alert(`Successfully injected simulated partner: "${randomName}"!`);
  }
}
