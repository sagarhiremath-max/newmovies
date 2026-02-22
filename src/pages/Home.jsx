import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Row from '../components/Row';
import MovieCard from '../components/MovieCard';
import { searchMovies, ROW_CATEGORIES } from '../services/api';

const Home = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('search');
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        if (query) {
            const fetchSearch = async () => {
                const results = await searchMovies(query);
                setSearchResults(results);
            };
            fetchSearch();
        }
    }, [query]);

    return (
        <div className="bg-netflix-black min-h-screen text-white overflow-x-hidden">
            <Navbar />
            {!query && <Hero />}

            <div className={`relative z-20 pl-4 md:pl-12 space-y-8 ${!query ? 'pb-20 -mt-24 md:-mt-32' : 'pt-24 pb-12'}`}>
                {query ? (
                    <div className="px-4 md:px-8 pr-8 md:pr-16">
                        <h2 className="text-2xl font-bold mb-6">Results for &quot;{query}&quot;</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-8 gap-x-4">
                            {searchResults.length > 0 ? (
                                searchResults.map(movie => (
                                    <div key={movie.imdbID} className="transform transition duration-300 hover:scale-105 hover:z-10 origin-center">
                                        <MovieCard movie={movie} />
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-400">No results found.</p>
                            )}
                        </div>
                    </div>
                ) : (
                    ROW_CATEGORIES.map((category) => (
                        <Row key={category.title} title={category.title} query={category.query} />
                    ))
                )}
            </div>

            <footer className="text-gray-500 text-center py-8 text-sm bg-black border-t border-gray-900 mt-12">
                <p>&copy; 2026 Movie Clone. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Home;
