import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="page">
      <header><div class="brand">RPO <span>/ SMA</span></div><a href="http://localhost:4200">← Root dashboard</a></header>
      <section class="hero">
        <p class="eyebrow">ANGULAR 18 • INDEPENDENT APPLICATION</p>
        <h1>SMA</h1>
        <p>This application is independently runnable and can be built/deployed separately.</p>
      </section>
      <section class="grid">
        <article class="card" *ngFor="let item of workflows">
          <div class="icon">▦</div><h2>{{ item }}</h2>
          <p>Sample workflow module for SMA.</p>
          <span class="tag">Workflow</span>
        </article>
      </section>
    </main>
  `,
  styles: [`
    :host { display:block; min-height:100vh; background:#f4f6fb; color:#172033; font-family:Arial,sans-serif; }
    .page { max-width:1100px; margin:auto; padding:28px; }
    header { display:flex; justify-content:space-between; align-items:center; padding:12px 0 28px; }
    .brand { font-weight:800; font-size:22px; } .brand span { color:#667085; font-weight:500; }
    a { color:#3156c8; text-decoration:none; }
    .hero { background:#172554; color:white; border-radius:22px; padding:38px; }
    .eyebrow { color:#a5b4fc; letter-spacing:2px; font-size:12px; font-weight:bold; }
    h1 { font-size:42px; margin:12px 0; } .hero p:last-child { color:#dbe4ff; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:18px; margin-top:24px; }
    .card { background:white; border:1px solid #e5e9f2; border-radius:16px; padding:24px; box-shadow:0 8px 24px #1c2a4410; }
    .icon { color:#3156c8; font-size:25px; } .tag { color:#3156c8; background:#edf1ff; padding:6px 10px; border-radius:20px; font-size:12px; }
  `]
})
class AppComponent {
  workflows = ["Vendor", "Inventory", "Logistics", "Reports"];
}
bootstrapApplication(AppComponent).catch(err => console.error(err));
