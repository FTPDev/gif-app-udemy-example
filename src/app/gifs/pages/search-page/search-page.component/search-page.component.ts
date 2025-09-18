import { Component, inject, signal } from '@angular/core';
import { GifList } from '@gifs/components/gif-list/gif-list';
import type { Gif } from '@gifs/interfaces/gif.interface';
import { SearchService } from '@gifs/services/search.service';
@Component({
  selector: 'app-search-page.component',
  imports: [GifList],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.css'
})
export default class SearchPageComponent {
  gifs = signal<Gif[]>([]);
  searchService = inject(SearchService);

  onSearch(query: string) {
    console.log(query);
    this.searchService.search(query);
  }
  ngOnInit() {
    this.gifs = this.searchService.gifs;
  }
}
