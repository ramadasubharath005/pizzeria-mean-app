import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { Ingredient } from '../../models';

const NON_VEG = ['Pepperoni', 'Chicken'];

@Component({
  selector: 'app-build-pizza',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="mx-auto" style="max-width: 520px">
      <p class="text-center">
        Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing
        ingredients from the list given below
      </p>

      @if (loadError()) {
        <p class="text-danger">{{ loadError() }}</p>
      }

      <table class="table table-striped align-middle">
        <tbody>
          @for (i of ingredients(); track i._id) {
            <tr>
              <td style="width: 80px">
                <img class="ingredient-img" [src]="i.image" [alt]="i.tname" />
              </td>
              <td>

                <b>{{ i.tname }}</b>
                {{ i.price | currency: 'INR' : 'symbol' : '1.2-2' }}
              </td>
              <td>
                <label>
                  <input
                    type="checkbox"
                    [checked]="isSelected(i._id)"
                    (change)="toggle(i._id)"
                  />
                  <span class="text-warning"> Add</span>
                </label>
              </td>
            </tr>
          }
        </tbody>
      </table>

      <h5 class="text-primary">Total Cost : {{ total() | currency: 'INR' : 'symbol' : '1.2-2' }}</h5>

      @if (message()) {
        <p class="text-danger">{{ message() }}</p>
      }

      <div class="text-center">
        <button class="btn btn-dark text-warning" (click)="build()">Build Ur Pizza</button>
      </div>
    </div>
  `,
})
export class BuildPizzaComponent implements OnInit {
  private api = inject(ApiService);

  private cart = inject(CartService);
  private router = inject(Router);

  ingredients = signal<Ingredient[]>([]);
  selected = signal<string[]>([]);
  loadError = signal('');
  message = signal('');

  total = computed(() =>
    this.ingredients()
      .filter((i) => this.selected().includes(i._id))
      .reduce((sum, i) => sum + i.price, 0)
  );

  ngOnInit(): void {
    this.api.getIngredients().subscribe({
      next: (data) => this.ingredients.set(data),
      error: () => this.loadError.set('Failed to load ingredients. Is the gateway running?'),
    });
  }

  isSelected(id: string): boolean {
    return this.selected().includes(id);
  }

  toggle(id: string): void {
    this.selected.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
    this.message.set('');
  }


  build(): void {
    const chosen = this.ingredients().filter((i) => this.selected().includes(i._id));

    if (chosen.length === 0) {
      this.message.set('Please select at least one ingredient.');
      return;
    }

    this.cart.add({
      id: 'custom-' + Date.now(),
      kind: 'custom',
      name: 'Custom Pizza (' + chosen.map((i) => i.tname).join(', ') + ')',
      price: this.total(),
      veg: !chosen.some((i) => NON_VEG.includes(i.tname)),
      image: '/images/logo.png',
    });

    this.router.navigate(['/cart']);
  }
}