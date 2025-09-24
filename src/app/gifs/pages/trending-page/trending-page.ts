import { Component, inject, signal,effect, viewChild, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { GifList } from "@gifs/components/gif-list/gif-list";
import { TrendingService } from '@gifs/services/trending.service';
import { Gif } from '@gifs/interfaces/gif.interface';
@Component({
  selector: 'app-trending-page.component',
  imports: [GifList],
  templateUrl: './trending-page.html',
})
export default class TrendingPageComponent{
  trendingService = inject(TrendingService);
  ngOnInit() {
    if (this.trendingService.gifs().length === 0)
    this.trendingService.loadInitialGifs();
  }
}
