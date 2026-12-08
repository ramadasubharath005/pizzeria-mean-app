import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-dark bg-black px-3">
      <div class="d-flex align-items-center gap-3">
        <a class="navbar-brand d-flex align-items-center gap-2 mb-0" routerLink="/">
          <span class="fs-3">Pizzeria</span>
          <img src="/images/logo.png" alt="Pizzeria logo" height="50" />
        </a>
        <a class="nav-link text-secondary" routerLink="/order" routerLinkActive="text-white">Order Pizza</a>
        <a class="nav-link text-secondary" routerLink="/build" routerLinkActive="text-white">Build Ur Pizza</a>
      </div>
      <a class="btn btn-warning" routerLink="/cart">
        🛒 Shopping Cart <span class="badge bg-dark">{{ cart.count() }}</span>
      </a>
    </nav>
  `,
})
export class NavbarComponent {
  cart = inject(CartService);
}