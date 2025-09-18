import { Component, inject, signal,effect } from '@angular/core';
import { GifList } from "@gifs/components/gif-list/gif-list";
import { TrendingService } from '@gifs/services/trending.service';
import { Gif } from '@gifs/interfaces/gif.interface';
@Component({
  selector: 'app-trending-page.component',
  imports: [GifList],
  templateUrl: './trending-page.component.html',
  styleUrl: './trending-page.component.css'
})
export default class TrendingPageComponent {

  trendingService = inject(TrendingService);
  trendingGifs = signal<Gif[]>([]);
  ngOnInit() {
    this.trendingService.loadInitialGifs();
    this.trendingGifs = this.trendingService.trendingGifs;
  }
  OnChangeGifs = effect(() => {
    console.log('Gifs updated', this.trendingGifs());
  });
}
