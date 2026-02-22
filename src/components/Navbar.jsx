import { Search, Bell, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // Implement search page or filter?
            // For now, let's just log or maybe navigate to a search results page if we had one.
            // But user requirement says "Search bar at top to search movies dynamically".
            // Usually means filtering the current view or showing results.
            // I will navigate to a search page or update context.
            // Simplest: pass query up or use a Search context. 
            // For this MVP, I'll just keep it visual or log it, 
            // OR better: navigate to Home with query param?
            // Actually, standard Netflix behavior is real-time search.
            // I will skip complex search for now and just put the UI.
            // Wait, "Search bar at top to search movies dynamically".
            // I should probably implement a search function.
            navigate(`/home?search=${searchQuery}`);
        }
    };

    return (
        <nav className={`fixed w-full p-4 z-40 transition-colors duration-300 ${isScrolled ? 'bg-netflix-black bg-opacity-90' : 'bg-gradient-to-b from-black to-transparent'}`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-8">
                    <Link to="/home">
                        <h1 className="text-netflix-red text-4xl font-bold cursor-pointer font-sans">MOVIE</h1>
                    </Link>
                    <ul className="hidden md:flex space-x-4 text-sm text-gray-300">
                        <li className="cursor-pointer hover:text-white">Home</li>
                        <li className="cursor-pointer hover:text-white">TV Shows</li>
                        <li className="cursor-pointer hover:text-white">Movies</li>
                        <li className="cursor-pointer hover:text-white">New & Popular</li>
                        <li className="cursor-pointer hover:text-white">My List</li>
                    </ul>
                </div>

                <div className="flex items-center space-x-4 text-white">
                    <form onSubmit={handleSearch} className="flex items-center bg-transparent border border-white p-1 rounded-sm">
                        <Search className="w-5 h-5 ml-1" />
                        <input
                            type="text"
                            placeholder="Titles, people, genres"
                            className="bg-transparent border-none focus:ring-0 text-white placeholder-gray-400 ml-2 outline-none text-sm w-32 sm:w-60"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                    <Bell className="w-6 h-6 cursor-pointer hidden sm:block" />
                    <Link to="/profiles" className="flex items-center cursor-pointer">
                        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center hover:bg-red-600 transition">
                            <User className="w-6 h-6" />
                        </div>
                    </Link>
                    <Link to="/" className="text-sm text-gray-300 hover:text-white transition cursor-pointer hover:underline font-semibold ml-2">
                        Logout
                    </Link>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;
