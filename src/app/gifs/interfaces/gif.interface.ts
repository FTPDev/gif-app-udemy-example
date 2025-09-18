export interface Gif {
    id: string;
    title: string;
    url: string;
}
export interface GiphyResponse {
    data: Gif[];
    pagination: {
        total_count: number;
        count: number;
        offset: number;
    };
    meta: {
        status: number;
        msg: string;
        response_id: string;
    };
}
 