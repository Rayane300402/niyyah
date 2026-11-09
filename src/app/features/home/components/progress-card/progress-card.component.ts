import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';

@Component({
  selector: 'app-progress-card',
  imports: [UiCardComponent],
  templateUrl: './progress-card.component.html',
  styleUrl: './progress-card.component.scss'
})
export class ProgressCardComponent {

  missedFastingRemaining = 0;

  voluntaryComplted = 0;
  voluntaryGoal = 52;
}
