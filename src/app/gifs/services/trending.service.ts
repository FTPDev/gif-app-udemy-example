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
    gifs = signal<Gif[]>([]);
    loading = signal(true);
    currentScrollState = signal(0);
    currentOffset = signal(0);
    LIMIT = 25;

    loadMoreGifs() {
        if (this.loading()) return;
        this.loading.set(true);
        this.currentOffset.set(this.currentOffset() + this.LIMIT);
        this.trending(this.LIMIT, this.currentOffset()).subscribe(response => {
            const newGifs = GifMapper.toGifs(response);
            this.gifs.update(currentGifs => [...currentGifs, ...newGifs]);
            this.loading.set(false);
        });
    }

    loadInitialGifs() {
        this.trending(25, 0).subscribe(response => {
            this.gifs.set(GifMapper.toGifs(response));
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