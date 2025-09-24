import { AfterViewInit, Component, computed, ElementRef, EventEmitter, input, output, viewChild, ViewChild } from '@angular/core';
import { GifListItem } from "./gif-list-item/gif-list-item";
import { Gif } from '@gifs/interfaces/gif.interface';

@Component({
  selector: 'app-gif-list',
  imports: [GifListItem],
  templateUrl: './gif-list.html',
  styleUrl: './gif-list.css'
})
export class GifList implements AfterViewInit {
  gifs = input.required<Gif[]>();
  moreClasses = input<string>('');
  OnBottomReached = output()
  gifsGrouped = computed(() => {
    const chunkSize = 3;
    const chunks = [];
    for (let i = 0; i < this.gifs().length; i += chunkSize) {
      chunks.push(this.gifs().slice(i, i + chunkSize));
    }
    return chunks;
  })

  divRef = viewChild<ElementRef<HTMLDivElement>>('gifsListContainer');
  ngAfterViewInit() {
    const savedScrollPosition = localStorage.getItem('trendingScrollPosition');
    if (savedScrollPosition) {
      const element = this.divRef()?.nativeElement;
      if (element) {
        element.scrollTop = parseInt(savedScrollPosition, 10);
      }
    }
  }
  OnScroll() {
    const element = this.divRef()?.nativeElement;
    if (!element) return;
    const scrollOnTop = element.scrollTop
    const clientHeight = element.clientHeight;
    const scrollHeight = element.scrollHeight;
    const atBottom = (scrollOnTop + clientHeight) >= (scrollHeight - 400);
    console.log({scrollOnTop, clientHeight, scrollHeight, atBottom});
    localStorage.setItem('trendingScrollPosition', scrollOnTop.toString());
    if (atBottom) {
      this.OnBottomReached.emit();
    }
  }


}
