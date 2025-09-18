import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import { Gif, GiphyResponse } from '@gifs/interfaces/gif.interface';
import { GifMapper } from '@gifs/mappers/gif.mapper';
@Injectable({
    providedIn: 'root'
})
export class TrendingService {
    private trendingUrl = 'https://api.giphy.com/v1/gifs/trending/';
    http = inject(HttpClient);
    trendingGifs = signal<Gif[]>([]);
    loading = signal(true);

    loadInitialGifs() {
        this.trending(25, 0).subscribe(response => {
            this.trendingGifs.set(GifMapper.toGifs(response));
            this.loading.set(false);
        });
    }
    trending(limit: number = 25, offset: number = 0) {
        return this.http.get<GiphyResponse>(this.trendingUrl, {
            params: {
                api_key: environment.apiKey,
                limit: limit.toString(),
                offset: offset.toString(),
                rating: 'g',
            }
        });
    }
}
