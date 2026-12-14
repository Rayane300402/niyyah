import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';

interface SettingsItem {
  title: string;
  subtitle: string;
  icon: string;
}
@Component({
  selector: 'app-app-settings-card',
  imports: [UiCardComponent],
  templateUrl: './app-settings-card.component.html',
  styleUrl: './app-settings-card.component.scss'
})
export class AppSettingsCardComponent {
  readonly settings: SettingsItem[] = [
    {
      title: 'Notifications',
      subtitle: 'Prayer time reminders',
      icon: 'bi bi-bell'
    },
    {
      title: 'Help',
      subtitle: 'App information',
      icon: 'bi bi-info-circle'
    }
  ]
}
