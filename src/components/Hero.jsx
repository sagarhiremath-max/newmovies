import { useEffect, useState } from 'react';
import { Play, Info } from 'lucide-react';
import { getMovieDetails } from '../services/api';

const Hero = () => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        // Fetch a specific cool movie for the Hero
        const fetchHero = async () => {
            // Inception ID: tt1375666
            // The Dark Knight: tt0468569
            // Interstellar: tt0816692
            // Avengers Endgame: tt4154796
            const ids = ['tt1375666', 'tt0468569', 'tt0816692', 'tt4154796'];
            const randomId = ids[Math.floor(Math.random() * ids.length)];
            const data = await getMovieDetails(randomId);
            setMovie(data);
        }
        fetchHero();
    }, []);

    if (!movie) return <div className="h-[550px] bg-black animate-pulse"></div>;

    return (
        <div className="relative h-[80vh] w-full text-white bg-black">
            <div className="absolute w-full h-[80vh] bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/1920x1080'}
                alt={movie.Title}
                className="w-full h-full object-cover object-top opacity-70 mask-image-gradient"
                style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
            <div className="absolute top-[30%] left-4 md:left-12 p-4 md:p-8 space-y-6 max-w-xl z-20">
                <h1 className="text-4xl md:text-6xl font-bold font-sans drop-shadow-lg">{movie.Title}</h1>
                <div className="flex items-center space-x-3 text-sm md:text-base font-semibold">
                    <span className="text-green-400">98% Match</span>
                    <span className="text-gray-300">{movie.Year}</span>
                    <span className="border border-gray-400 px-1 text-xs text-gray-300 rounded">{movie.Rated}</span>
                    <span className="text-gray-300">{movie.Runtime}</span>
                </div>
                <p className="text-white text-sm md:text-lg line-clamp-3 drop-shadow-md pb-4">
                    {movie.Plot}
                </p>
                <div className="flex items-center space-x-4">
                    <button className="bg-white text-black px-6 py-2 rounded font-bold flex items-center hover:bg-opacity-80 transition transform hover:scale-105">
                        <Play className="w-5 h-5 mr-2 fill-black" />
                        Play
                    </button>
                    <button className="bg-gray-500 bg-opacity-70 text-white px-6 py-2 rounded font-bold flex items-center hover:bg-opacity-50 transition transform hover:scale-105">
                        <Info className="w-5 h-5 mr-2" />
                        More Info
                    </button>
                </div>
            </div>

            <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-netflix-black via-netflix-black/60 to-transparent z-10"></div>
        </div>
    );
};
export default Hero;
