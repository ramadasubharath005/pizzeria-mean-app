import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Pizza } from '../../models';
import { VegMarkComponent } from '../../components/veg-mark/veg-mark.component';

@Component({
  selector: 'app-order-pizza',
  standalone: true,
  imports: [CurrencyPipe, VegMarkComponent],
  template: `
    @if (loading()) {
      <p>Loading menu...</p>
    } @else if (error()) {
      <p class="text-danger">{{ error() }}</p>
    } @else {
      <div class="row g-3">
        @for (p of pizzas(); track p._id) {
          <div class="col-md-6">
            <div class="card h-100 p-3">
              <div class="row">
                <div class="col-8">
                  <h5 class="d-flex align-items-center gap-2">
                    {{ p.name }} <app-veg-mark [veg]="p.type === 'veg'" />
                  </h5>
                  <p class="mb-2">{{ p.description }}</p>
                  <p class="mb-1"><b>Ingredients:</b> {{ p.ingredients.join(', ') }}</p>
                  <p class="mb-2"><b>Toppings:</b> {{ p.topping.join(', ') }}</p>
                  <b>{{ p.price | currency: 'INR' : 'symbol' : '1.2-2' }}</b>
                </div>
                <div class="col-4 text-center">

                  <img class="pizza-img" [src]="p.image" [alt]="p.name" />
                  <button class="btn btn-warning btn-sm mt-2" (click)="add(p)">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    }
  `,
})
export class OrderPizzaComponent implements OnInit {
  private api = inject(ApiService);
  private cart = inject(CartService);

  pizzas = signal<Pizza[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.api.getPizzas().subscribe({
      next: (data) => {
        this.pizzas.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load the menu. Is the gateway running?');
        this.loading.set(false);
      },
    });
  }


  add(p: Pizza): void {
    this.cart.add({
      id: 'pizza-' + p._id,
      kind: 'pizza',
      name: p.name,
      price: p.price,
      veg: p.type === 'veg',
      image: p.image,
    });
  }
}