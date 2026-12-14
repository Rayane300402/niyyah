import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';
import { UiButtonComponent } from '../../../shared/ui-button/ui-button.component';


interface DhikrItem {
  arabic: string;
  transliteration: string;
}

@Component({
  selector: 'app-dhikr-card',
  imports: [UiCardComponent, UiButtonComponent],
  templateUrl: './dhikr-card.component.html',
  styleUrl: './dhikr-card.component.scss'
})
export class DhikrCardComponent {

  readonly adhkar: DhikrItem[] = [
    {
      arabic: 'أَسْتَغْفِرُ اللهَ',
      transliteration: 'Astaghfirullah'
    },
    {
      arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
      transliteration: 'Allahumma salli wa sallim ala nabiyyina Muhammad'
    },
    {
      arabic: 'لَا إِلَهَ إِلَّا اللهُ',
      transliteration: 'La ilaha illa Allah'
    },
    {
      arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
      transliteration: 'SubhanAllahi wa bihamdihi'
    },
    {
      arabic: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ',
      transliteration: "HasbunAllahu wa ni'mal wakeel"
    },
    {
      arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ',
      transliteration: 'La hawla wa la quwwata illa billah'
    }
  ];

  currentIndex = 0;
  count = 0;

  get currentDhikr(): DhikrItem {
    return this.adhkar[this.currentIndex];
  }

  increment(): void {
    this.count++;
  }

  nextDhikr(): void {
    this.currentIndex =
      (this.currentIndex + 1) % this.adhkar.length;

    this.count = 0;
  }

}
