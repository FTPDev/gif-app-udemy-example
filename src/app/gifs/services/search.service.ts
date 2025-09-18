import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import { Gif, GiphyResponse } from '@gifs/interfaces/gif.interface';
import { map, Observable, pipe, tap } from 'rxjs';
import { GifMapper } from '@gifs/mappers/gif.mapper';
@Injectable({
    providedIn: 'root'
})
export class SearchService {
    private apiKey = environment.apiKey;
    private searchUrl = 'https://api.giphy.com/v1/gifs/search';
    private maxHistoryLength = 10;
    history: Record<string, Gif[]> = {};
    loading = signal(false);
    gifs = signal<Gif[]>([]);
    http = inject(HttpClient);

    search(q: string, limit: number = 25, offset: number = 0) {
        if (this.loading()) return;
        this.loading.set(true);
        return this.http.get<GiphyResponse>(this.searchUrl, {
            params: {
                api_key: this.apiKey,
                q: q,
                limit: limit.toString(),
                offset: offset.toString(),
                rating: 'g',
                lang: 'en',
                bundle: 'messaging_non_clips'
            }
        }).pipe(map(response => this.gifs.set(GifMapper.toGifs(response))), tap(() => this.loading.set(false))), tap(() => {
            if (!this.history[q]) {
                const gifs = this.gifs();
                this.history = { [q]: gifs, ...this.history };
                if (Object.keys(this.history).length > this.maxHistoryLength) {
                    this.history = Object.fromEntries(Object.entries(this.history).slice(0, this.maxHistoryLength));
                }
            }
        });
    }
}
