import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { VegMarkComponent } from '../../components/veg-mark/veg-mark.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, VegMarkComponent],
  template: `
    @if (paidAmount() !== null) {
      <div class="alert alert-success text-center">
        Payment of {{ paidAmount() | currency: 'INR' : 'symbol' : '1.2-2' }} successful. Thank you for ordering!
        <div class="mt-2"><a class="btn btn-warning btn-sm" routerLink="/order">Order more pizza</a></div>
      </div>
    } @else if (cart.items().length === 0) {
      <div class="text-center">
        <h4>Your cart is empty.</h4>
        <a class="btn btn-warning mt-2" routerLink="/order">Order Pizza</a>
      </div>
    } @else {
      <div class="row g-4">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header fs-3">My Cart</div>
            <ul class="list-group list-group-flush">
              @for (item of cart.items(); track item.id) {
                <li class="list-group-item d-flex align-items-center justify-content-between gap-2">
                  <img class="cart-img" [src]="item.image" [alt]="item.name" />
                  <app-veg-mark [veg]="item.veg" />
                  <div class="text-center flex-grow-1">

                    <b>{{ item.name }}</b>
                    <div>{{ item.price | currency: 'INR' : 'symbol' : '1.2-2' }}</div>
                  </div>
                  <div class="btn-group">
                    <button class="btn btn-secondary btn-sm" (click)="cart.decrease(item.id)">-</button>
                    <span class="btn btn-light btn-sm disabled">{{ item.qty }}</span>
                    <button class="btn btn-secondary btn-sm" (click)="cart.increase(item.id)">+</button>
                  </div>
                  <b>{{ (item.price * item.qty) | currency: 'INR' : 'symbol' : '1.2-2' }}</b>
                  <button class="btn btn-link text-danger" aria-label="Remove item" (click)="cart.remove(item.id)">🗑</button>
                </li>
              }
            </ul>
            <div class="card-body text-end fs-5">
              Sub Total : {{ cart.grandTotal() | currency: 'INR' : 'symbol' : '1.2-2' }}
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card">
            <div class="card-header fs-5">The total amount of</div>
            <div class="card-body">
              <div class="d-flex justify-content-between">
                <span>Pizza</span>
                <span>{{ cart.pizzaTotal() | currency: 'INR' : 'symbol' : '1.2-2' }}</span>
              </div>
              <div class="d-flex justify-content-between mt-2">
                <span>Ingredients</span>
                <span>{{ cart.ingredientTotal() | currency: 'INR' : 'symbol' : '1.2-2' }}</span>
              </div>
            </div>

            <div class="card-footer text-end fs-5">
              <b>Total : {{ cart.grandTotal() | currency: 'INR' : 'symbol' : '1.2-2' }}</b>
            </div>
          </div>
          <div class="d-flex justify-content-center gap-3 mt-3">
            <button class="btn btn-warning px-4" (click)="pay()">Pay</button>
            <button class="btn btn-dark px-4" (click)="cart.clear()">Clear</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class CartComponent {
  cart = inject(CartService);
  paidAmount = signal<number | null>(null);

  pay(): void {
    this.paidAmount.set(this.cart.grandTotal());
    this.cart.clear();
  }
}