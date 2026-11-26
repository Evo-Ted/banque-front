import { Component, computed, inject, input } from '@angular/core';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { Customer } from '../../../../core/api/models';

@Component({
  selector: 'app-customers-card',
  imports: [],
  templateUrl: './customers-card.component.html',
  styleUrl: './customers-card.component.css'
})
export class CustomersCardComponent {
  readonly locale = inject(LocaleService);
  readonly texts = computed(() => this.locale.settings().texts);
  readonly customer = input.required<Customer>();
}
