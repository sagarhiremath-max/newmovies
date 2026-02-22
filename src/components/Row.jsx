/* eslint-disable react/prop-types */
import { useEffect, useState, useRef } from 'react';
import { searchMovies } from '../services/api';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Row = ({ title, query }) => {
    const [movies, setMovies] = useState([]);
    const rowRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            const results = await searchMovies(query);
            if (results && results.length > 0) {
                setMovies(results);
            }
        };
        fetchData();
    }, [query]);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="relative my-8 px-4 md:px-12 group">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-white hover:text-gray-300 cursor-pointer transition-colors duration-200">{title}</h2>

            <button
                className="absolute left-2 top-[60%] transform -translate-y-1/2 z-40 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 h-40 w-12 hidden group-hover:flex items-center justify-center transition-opacity duration-300 rounded mr-2 opacity-0 group-hover:opacity-100 cursor-pointer"
                onClick={() => scroll('left')}
            >
                <ChevronLeft className="w-8 h-8" />
            </button>

            <div
                ref={rowRef}
                className="flex items-center space-x-4 overflow-x-scroll scrollbar-hide py-4 px-2"
                style={{ scrollBehavior: 'smooth' }}
            >
                {movies.map((movie) => (
                    <div key={movie.imdbID} className="bg-transparent flex-none transform transition-transform duration-300 hover:scale-105 hover:z-10 origin-center">
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>

            <button
                className="absolute right-2 top-[60%] transform -translate-y-1/2 z-40 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 h-40 w-12 hidden group-hover:flex items-center justify-center transition-opacity duration-300 rounded ml-2 opacity-0 group-hover:opacity-100 cursor-pointer"
                onClick={() => scroll('right')}
            >
                <ChevronRight className="w-8 h-8" />
            </button>
        </div>
    );
};

export default Row;
