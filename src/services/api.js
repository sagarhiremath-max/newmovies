import axios from 'axios';

const API_KEY = '4ae250ab';
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
    baseURL: BASE_URL,
});

export const getMovieDetails = async (id) => {
    try {
        const { data } = await api.get('', {
            params: {
                i: id,
                apikey: API_KEY,
                plot: 'full'
            }
        });
        return data;
    } catch (error) {
        console.error("Error fetching detail:", error);
        return null;
    }
};

export const searchMovies = async (query) => {
    try {
        const [page1, page2] = await Promise.all([
            api.get('', { params: { s: query, apikey: API_KEY, type: 'movie', page: 1 } }),
            api.get('', { params: { s: query, apikey: API_KEY, type: 'movie', page: 2 } })
        ]);

        let results = [];
        if (page1.data.Response === 'True') results = [...results, ...page1.data.Search];
        if (page2.data.Response === 'True') results = [...results, ...page2.data.Search];

        // Remove duplicates just in case
        return Array.from(new Map(results.map(movie => [movie.imdbID, movie])).values());
    } catch (error) {
        console.error("Error searching:", error);
        return [];
    }
};

export const ROW_CATEGORIES = [
    { title: "Trending Now", query: "2024" },
    { title: "Top Rated", query: "Oscar" },
    { title: "Action Movies", query: "Action" },
    { title: "Comedy Hits", query: "Comedy" },
    { title: "Horror Movies", query: "Horror" },
    { title: "Sci-Fi & Fantasy", query: "Sci-Fi" },
    { title: "Documentaries", query: "Documentary" },
];
