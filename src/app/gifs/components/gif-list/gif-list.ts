import { Component, computed, input } from '@angular/core';
import { GifListItem } from "./gif-list-item/gif-list-item";
import { Gif } from '@gifs/interfaces/gif.interface';

@Component({
  selector: 'app-gif-list',
  imports: [GifListItem],
  templateUrl: './gif-list.html',
  styleUrl: './gif-list.css'
})
export class GifList {
  gifs = input.required<Gif[]>();
  gifsGrouped = computed(() => {
    const chunkSize = 3;
    const chunks = [];
    for (let i = 0; i < this.gifs().length; i += chunkSize) {
      chunks.push(this.gifs().slice(i, i + chunkSize));
    }
    return chunks;
  })
}
