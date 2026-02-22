/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.imdbID}`}>
            <motion.div
                className="relative min-w-[160px] md:min-w-[200px] h-[240px] md:h-[300px] bg-gray-900 rounded bg-opacity-10 overflow-hidden cursor-pointer shadow-lg"
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ duration: 0.2 }}
            >
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300'}
                    alt={movie.Title}
                    className="w-full h-full object-cover"
                />

                {/* Fallback title if image fails or for access */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
                    <h3 className="text-white text-xs md:text-sm font-bold truncate">{movie.Title}</h3>
                    <p className="text-gray-400 text-xs">{movie.Year}</p>
                </div>
            </motion.div>
        </Link>
    );
};

export default MovieCard;
