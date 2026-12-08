import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar />
    <div class="container my-4">
      <router-outlet />
    </div>
    <footer class="text-center py-3 footer-text">
      Copyrights &#64; 2017 Pizzeria. All rights reserved.
    </footer>
  `,
})
export class AppComponent {}