import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AmountsVisibilityService {
  private readonly hiddenState = signal(false);
  readonly hidden = this.hiddenState.asReadonly();

  toggle(): void {
    this.hiddenState.update((hidden) => !hidden);
  }
}
