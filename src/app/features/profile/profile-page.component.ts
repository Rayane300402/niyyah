import { Component } from '@angular/core';
import { PageHeaderComponent } from '../shared/page-header/page-header.component';
import { AppSettingsCardComponent } from './components/app-settings-card/app-settings-card.component';
import { DataCardComponent } from './components/data-card/data-card.component';
import { FooterComponent } from './components/footer/footer.component';
@Component({
  selector: 'app-profile-page',
  imports: [PageHeaderComponent, AppSettingsCardComponent, DataCardComponent, FooterComponent],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss'
})
export class ProfilePageComponent {

}
