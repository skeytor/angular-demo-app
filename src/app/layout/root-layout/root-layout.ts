import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar';

@Component({
  selector: 'app-root-layout',
  imports: [RouterOutlet, Navbar],
  template: `
    <header>
      <app-navbar />
    </header>
    <main class="main-content">
      <router-outlet />
    </main>
  `,
  styles: `
  .main-content {
    padding: 1rem;
  }
  `,
})
export class RootLayout {}
