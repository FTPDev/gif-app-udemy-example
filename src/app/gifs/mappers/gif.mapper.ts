import { Gif, GiphyResponse } from "@gifs/interfaces/gif.interface";


export class GifMapper {
    static toGifs(items: GiphyResponse): Gif[] {
        return items.data.map(GifMapper.toGif);
    }
    static toGif(item: any ): Gif {
        return {
            id: item.id,
            title: item.title,
            url: item.images?.original?.url || ''
        };
    }
}