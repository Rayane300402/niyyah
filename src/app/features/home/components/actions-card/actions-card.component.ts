import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-actions-card',
  imports: [UiCardComponent],
  templateUrl: './actions-card.component.html',
  styleUrl: './actions-card.component.scss'
})
export class ActionsCardComponent {

  constructor(private router: Router){}

  goToCreate(): void {
    this.router.navigate(['/create']);
  }

   goToCalendar(): void {
    this.router.navigate(['/calendar']);
  }

}
