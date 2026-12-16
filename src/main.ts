import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { HeaderComponent, SidebarComponent, SidebarMenuItem } from 'shared-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    SidebarComponent
  ],
  template: `
    <shared-header
      appName="SMA Application"
      userName="Admin"
      (logout)="onLogout()">
    </shared-header>

    <div class="main-layout">

      <shared-sidebar
        appName="SMA"
        [menuItems]="sidebarItems"
        activeItem="Dashboard"
        (menuClick)="onMenuClick($event)">
      </shared-sidebar>

      <main class="content">

        <div class="top-bar">
          <div class="brand">RPO <span>/ SMA</span></div>
          <a href="http://localhost:4200">← Root dashboard</a>
        </div>

        <section class="hero">
          <p class="eyebrow">ANGULAR 18 • INDEPENDENT APPLICATION</p>
          <h1>SMA Dashboard</h1>
          <p>This application is independently runnable and deployable.</p>
        </section>

        <section class="grid">
          <article class="card" *ngFor="let item of workflows">
            <div class="icon">▦</div>
            <h2>{{ item }}</h2>
            <p>Sample workflow module for SMA.</p>
            <span class="tag">Workflow</span>
          </article>
        </section>

      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f4f6fb;
      color: #172033;
      font-family: Arial, sans-serif;
    }

    .main-layout {
      display: flex;
      min-height: calc(100vh - 65px);
    }

    .content {
      flex: 1;
      min-width: 0;
      padding: 28px;
    }

    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 28px;
    }

    .brand {
      font-weight: 800;
      font-size: 22px;
    }

    .brand span {
      color: #667085;
      font-weight: 500;
    }

    a {
      color: #3156c8;
      text-decoration: none;
    }

    .hero {
      background: #172554;
      color: white;
      border-radius: 22px;
      padding: 38px;
    }

    .eyebrow {
      color: #a5b4fc;
      letter-spacing: 2px;
      font-size: 12px;
      font-weight: bold;
    }

    h1 {
      font-size: 42px;
      margin: 12px 0;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 18px;
      margin-top: 24px;
    }

    .card {
      background: white;
      border: 1px solid #e5e9f2;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 8px 24px #1c2a4410;
    }

    .icon {
      color: #3156c8;
      font-size: 25px;
    }

    .tag {
      color: #3156c8;
      background: #edf1ff;
      padding: 6px 10px;
      border-radius: 20px;
      font-size: 12px;
    }
  `]
})
class AppComponent {

  workflows = ["Vendor", "Inventory", "Logistics", "Reports"];

  sidebarItems: SidebarMenuItem[] = [
    { label: 'Dashboard', icon: '🏠' },
    { label: 'Vendors', icon: '🏢' },
    { label: 'Inventory', icon: '📦' },
    { label: 'Logistics', icon: '🚚' },
    { label: 'Reports', icon: '📊' }
  ];

  onMenuClick(item: SidebarMenuItem): void {
    console.log('SMA menu selected:', item.label);
  }

  onLogout(): void {
    console.log('SMA logout clicked');
  }

}

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));