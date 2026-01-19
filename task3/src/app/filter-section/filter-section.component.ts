import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filter-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './filter-section.component.html',
  styleUrls: ['./filter-section.component.css']
})
export class FilterSectionComponent {
  @Input() filters: { label: string; value: string; type: string }[] = [];

  resetFilters() {
    console.log('Reset filters');
  }

  loadData() {
    console.log('Load data');
  }
}
