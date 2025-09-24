import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '@gifs/services/search.service';
import { map, tap } from 'rxjs';
import { GifList } from "@gifs/components/gif-list/gif-list";

@Component({
  selector: 'app-history-page',
  imports: [GifList],
  templateUrl: './history-page.html',
  styleUrl: './history-page.css'
})
export default class HistoryPage {
  query = toSignal(inject(ActivatedRoute).params.pipe(map(params => params['query'])));
  searchService = inject(SearchService);
  gifs = computed(() => {
    const query = this.query();
    return this.searchService.history()[query] || [];
  });
  ngOnInit() {
    console.log(this.query());
  }
} 
