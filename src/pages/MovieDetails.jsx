/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import Navbar from '../components/Navbar';
import { ArrowLeft, Star, Calendar, Clock } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            const data = await getMovieDetails(id);
            setMovie(data);
            setLoading(false);
        };
        fetchDetails();
    }, [id]);

    if (loading) return <div className="h-screen w-full flex items-center justify-center bg-black text-white text-2xl font-bold animate-pulse">Loading...</div>;
    if (!movie) return <div className="h-screen w-full flex items-center justify-center bg-black text-white text-2xl font-bold">Movie not found.</div>;

    return (
        <div className="bg-netflix-black min-h-screen text-white font-sans overflow-x-hidden">
            <Navbar />
            <div className="relative pt-32 px-4 md:px-16 pb-12 flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-12 max-w-7xl mx-auto">
                {/* Simulated Backdrop for OMDb using blurred poster */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <img src={movie.Poster !== 'N/A' ? movie.Poster : ''} alt="" className="w-full h-full object-cover opacity-10 blur-3xl scale-125" />
                    <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/90 to-transparent"></div>
                </div>

                <div className="relative z-10 w-full md:w-1/3 flex-shrink-0 flex justify-center md:justify-start">
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                        alt={movie.Title}
                        className="w-64 md:w-full max-w-sm rounded-lg shadow-2xl hover:scale-[1.02] transition duration-300 border border-gray-800"
                    />
                </div>

                <div className="relative z-10 flex-1 space-y-6 text-center md:text-left">
                    <Link to="/home" className="inline-flex items-center text-gray-400 hover:text-white transition mb-4 group font-medium">
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition" />
                        Back to Home
                    </Link>

                    <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg tracking-tight">{movie.Title}</h1>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm md:text-base text-gray-300 font-semibold">
                        <span className="flex items-center text-yellow-400"><Star className="w-4 h-4 mr-1 fill-yellow-400" /> {movie.imdbRating}</span>
                        <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {movie.Year}</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {movie.Runtime}</span>
                        <span className="border border-gray-500 px-2 py-0.5 rounded text-xs uppercase tracking-wide">{movie.Rated}</span>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-2">
                        {movie.Genre && movie.Genre.split(', ').map((g) => (
                            <span key={g} className="bg-white/10 text-gray-200 px-3 py-1 rounded-full text-xs md:text-sm hover:bg-white/20 transition cursor-default">
                                {g}
                            </span>
                        ))}
                    </div>

                    <p className="text-gray-300 text-lg leading-relaxed max-w-3xl drop-shadow-md">
                        {movie.Plot}
                    </p>

                    <div className="space-y-3 pt-6 border-t border-gray-800 text-sm text-gray-400">
                        <p><span className="text-gray-200 font-bold block md:inline md:mr-2">Director:</span> {movie.Director}</p>
                        <p><span className="text-gray-200 font-bold block md:inline md:mr-2">Cast:</span> {movie.Actors}</p>
                        <p><span className="text-gray-200 font-bold block md:inline md:mr-2">Writer:</span> {movie.Writer}</p>
                        <p><span className="text-gray-200 font-bold block md:inline md:mr-2">Awards:</span> {movie.Awards}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
