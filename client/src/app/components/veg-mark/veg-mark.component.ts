import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-veg-mark',
  standalone: true,
  template: `
    <span class="veg-box" [class.veg]="veg" [class.nonveg]="!veg">
      <span class="veg-dot"></span>
    </span>
  `,
})
export class VegMarkComponent {
  @Input() veg = true;
}