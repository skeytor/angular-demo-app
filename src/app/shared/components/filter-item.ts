import { Component, input, output } from '@angular/core';

@Component({
  selector: 'filter-item',
  template: ``,
  styles: ``,
})
export class FilterItem<T> {
  readonly items = input<T[]>();
  readonly searchTerm = input<string>('');
  readonly filteredItems = output<T[]>();
}
