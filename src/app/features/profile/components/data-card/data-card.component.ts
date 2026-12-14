import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';
import { UiButtonComponent } from '../../../shared/ui-button/ui-button.component';

@Component({
  selector: 'app-data-card',
  imports: [UiCardComponent, UiButtonComponent],
  templateUrl: './data-card.component.html',
  styleUrl: './data-card.component.scss'
})
export class DataCardComponent {
  totalFastsLogged = 0;
  missedDaysToMakeUp = 0;
}
