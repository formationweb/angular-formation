import { Component, effect, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-opacity',
  template: `
    <input
      type="range"
      min="0"
      max="1"
      step="0.01"
      [(ngModel)]="opacity"
    />
    <div [style]="{ backgroundColor: color(), opacity: opacity() }"></div>
  `,
  styles: `
    div {
      width: 100px;
      height: 100px;
    }
  `,
})
export class Opacity {
  readonly opacity = model(1);
  readonly color = input('black');
  readonly onChange = output<number>();

  constructor() {
    effect(() => {
       this.onChange.emit(this.opacity())
    })
  }
}
