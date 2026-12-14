import { Component, OnInit } from '@angular/core';

import { PrayerTimes, PrayerTimesService } from '../../core/api/prayer-times.service';
import { IslamicContentService } from '../../core/api/islamic-content.service';

import { PageHeaderComponent } from '../shared/page-header/page-header.component';

import { CurrentTimeComponent } from './components/current-time/current-time.component';
import { FastingActionComponent } from './components/fasting-action/fasting-action.component';
import { MaghribCountdownComponent } from './components/maghrib-countdown/maghrib-countdown.component';
import { FastingStatusComponent } from './components/fasting-status/fasting-status.component';
import { ProgressCardComponent } from './components/progress-card/progress-card.component';
import { ContentCardComponent } from './components/content-card/content-card.component';
import { TasbihCardComponent } from './components/tasbih-card/tasbih-card.component';
import { ActionsCardComponent } from './components/actions-card/actions-card.component';
import { DhikrCardComponent } from './components/dhikr-card/dhikr-card.component';

@Component({
  selector: 'app-home-page',
  imports: [PageHeaderComponent, CurrentTimeComponent, FastingActionComponent, MaghribCountdownComponent, FastingStatusComponent, ProgressCardComponent, ContentCardComponent, TasbihCardComponent, ActionsCardComponent, DhikrCardComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  prayerTimes?: PrayerTimes;

  isFastingUi = false;

  constructor(private prayerTimesService: PrayerTimesService, private islamicContentService: IslamicContentService) { }

  ngOnInit(): void {
    this.loadPrayerTimes();
  }

  private loadPrayerTimes(): void {
    this.prayerTimesService
      .getTodayPrayerTimes('Tripoli', 'LB')
      .subscribe({
        next: times => {
          this.prayerTimes = times;

          console.log('Prayer tim4es:', times)
        },
        error: error => {
          console.error('Failed to load:', error)
        }
      })
  }

}
