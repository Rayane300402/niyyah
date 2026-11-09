import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { forkJoin, take, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';



import { UiCardComponent } from '../../../shared/ui-card/ui-card.component';
import { IslamicContent } from '../../../../core/api/models/islamic-content.model';
import { IslamicContentService } from '../../../../core/api/islamic-content.service';

@Component({
  selector: 'app-content-card',
  imports: [UiCardComponent],
  templateUrl: './content-card.component.html',
  styleUrl: './content-card.component.scss'
})
export class ContentCardComponent implements OnInit {
  currentContent?: IslamicContent;

  private content: IslamicContent[] = [];
  private currentIndex = 0;

  private readonly destroyRef = inject(DestroyRef);

  constructor(private islamicContentService: IslamicContentService) { }

  ngOnInit(): void {
    this.loadContent()
  }

  private loadContent(): void {
    forkJoin({
      hadiths: this.islamicContentService.searchHadiths('fasting'),
      duas: this.islamicContentService.searchDuas('fastingt')
    })
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: ({ hadiths, duas }) => {
          this.content = this.buildContentPool(hadiths, duas);

          if(this.content.length == 0 ){
            return;
          }

          this.currentContent = this.content[0];

          this.startRotation();

        },
        error: error => {
          console.error('Failed to load Islamic content: ', error)
        }
      })
  }

  private startRotation(): void {
    timer(60_000, 60_000)
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.showNextContent();
      });
  }

  private showNextContent(): void {
    if (this.content.length === 0) {
      return;
    }

    this.currentIndex =
      (this.currentIndex + 1) % this.content.length;

    this.currentContent = this.content[this.currentIndex];
  }

  private buildContentPool(
    hadiths: IslamicContent[],
    duas: IslamicContent[]
  ): IslamicContent[] {
    const pool: IslamicContent[] = [];

    hadiths.forEach((hadith, index) => {
      pool.push(hadith);

      if ((index + 1) % 3 === 0 && duas.length > 0) {
        const duaIndex =
          Math.floor(index / 3) % duas.length;

        pool.push(duas[duaIndex]);
      }
    });

    return pool;
  }

}
