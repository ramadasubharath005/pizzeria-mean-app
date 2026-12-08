import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models';

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>([]);

  count = computed(() => this.items().reduce((sum, i) => sum + i.qty, 0));

  pizzaTotal = computed(() =>
    this.items()
      .filter((i) => i.kind === 'pizza')
      .reduce((sum, i) => sum + i.price * i.qty, 0)
  );

  ingredientTotal = computed(() =>
    this.items()
      .filter((i) => i.kind === 'custom')
      .reduce((sum, i) => sum + i.price * i.qty, 0)
  );

  grandTotal = computed(() => this.pizzaTotal() + this.ingredientTotal());

  add(item: Omit<CartItem, 'qty'>): void {
    const existing = this.items().find((i) => i.id === item.id);
    if (existing) {
      this.increase(item.id);
    } else {
      this.items.update((list) => [...list, { ...item, qty: 1 }]);
    }
  }


  increase(id: string): void {
    this.items.update((list) =>
      list.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  }

  decrease(id: string): void {
    this.items.update((list) =>
      list.map((i) => (i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i))
    );
  }

  remove(id: string): void {
    this.items.update((list) => list.filter((i) => i.id !== id));
  }

  clear(): void {
    this.items.set([]);
  }
}