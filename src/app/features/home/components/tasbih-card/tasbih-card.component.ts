import { Component } from '@angular/core';
import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';
import { UiButtonComponent } from '../../../shared/ui-button/ui-button.component';

interface TasbihItem {
  arabic: string;
  transliteration: string;
  target: number;
}

@Component({
  selector: 'app-tasbih-card',
  imports: [UiCardComponent, UiButtonComponent],
  templateUrl: './tasbih-card.component.html',
  styleUrl: './tasbih-card.component.scss'
})
export class TasbihCardComponent {
  readonly tasabih: TasbihItem[] = [
    {
      arabic: 'سُبْحَانَ اللهِ',
      transliteration: 'SubhanAllah',
      target: 33
    },
    {
      arabic: 'الْحَمْدُ للهِ',
      transliteration: 'Alhamdulillah',
      target: 33
    },
    {
      arabic: 'اللهُ أَكْبَرُ',
      transliteration: 'Allahu Akbar',
      target: 34
    }
  ];

  currentIndex = 0;
  count = this.tasabih[0].target;
  isCompleted = false;

  get currentTasbih(): TasbihItem {
    return this.tasabih[this.currentIndex];
  }

  decrement(): void {
    if (this.isCompleted) {
      return;
    }

    this.count--;

    if (this.count <= 0) {
      this.moveToNextTasbih();
    }
  }

  private moveToNextTasbih(): void {
    const isLastTasbih =
      this.currentIndex === this.tasabih.length - 1;

    if (isLastTasbih) {
      this.count = 0;
      this.isCompleted = true;
      return;
    }

    this.currentIndex++;
    this.count = this.currentTasbih.target;
  }

  restart(): void {
    this.currentIndex = 0;
    this.count = this.currentTasbih.target;
    this.isCompleted = false;
  }
}
