import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GifList } from '@gifs/components/gif-list/gif-list';
import type { Gif } from '@gifs/interfaces/gif.interface';
import { SearchService } from '@gifs/services/search.service';
import { tap } from 'rxjs';
@Component({
  selector: 'app-search-page.component',
  imports: [GifList],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.css'
})
export default class SearchPage {
  searchService = inject(SearchService);
}
