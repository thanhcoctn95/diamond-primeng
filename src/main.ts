import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app.config';
import { AppComponent } from './app.component';

// Áp theme tối đã lưu sớm nhất có thể (tránh nháy màn hình)
(() => {
  try {
    const saved = localStorage.getItem('layout_config');
    // Cùng nguồn mặc định với LayoutService (light) để không nháy tối → sáng
    const dark = saved ? JSON.parse(saved)?.darkTheme === true : false;
    document.documentElement.classList.toggle('app-dark', !!dark);
  } catch {}
})();

bootstrapApplication(AppComponent, {
  ...appConfig,
  providers: [provideZoneChangeDetection(), ...appConfig.providers],
}).catch((err) => console.error(err));
