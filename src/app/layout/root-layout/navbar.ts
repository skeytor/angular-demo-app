import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  label: string;
  url: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      @for (link of links(); track $index) {
        <a
          [routerLink]="link.url"
          [routerLinkActiveOptions]="{ exact: true }"
          routerLinkActive="active"
          >{{ link.label }}</a
        >
      }
    </nav>
  `,
  styles: `
    .navbar {
      background-color: #f8f9fa;
      padding: 1rem;
    }
    .navbar a {
      margin-right: 1rem;
      text-decoration: none;
    }
    .navbar a:hover {
      text-decoration: underline;
    }
    .navbar a.active {
      font-weight: bold;
      text-decoration: underline;
    }
  `,
})
export class Navbar {
  readonly links = signal<NavLink[]>([
    { label: 'Home', url: '/' },
    { label: 'Contacts', url: '/contacts' },
    { label: 'Orders', url: '/orders/register' },
  ]);
}
