import { Component } from '@angular/core';
import { FilterSectionComponent } from './filter-section/filter-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FilterSectionComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  filters = [
  { label: 'Period', value: 'Eigener Zeitraum', type: 'dropdown' },
  { label: 'Start Date', value: '18.11.2024', type: 'calendar' }
];
}
