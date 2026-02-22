import { useNavigate } from 'react-router-dom';

const Profiles = () => {
    const navigate = useNavigate();

    const profiles = [
        { id: 1, name: 'User', avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png' },
        { id: 2, name: 'Kids', avatar: 'https://mir-s3-cdn-cf.behance.net/project_modules/disp/e70b1333850498.56ba69ac32e3b.png' },
        { id: 3, name: 'Guest', avatar: 'https://mir-s3-cdn-cf.behance.net/project_modules/disp/366be133850498.56ba69ac36858.png' },
    ];

    const handleProfileClick = () => {
        navigate('/home');
    };

    return (
        <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center text-white font-sans">
            <h1 className="text-3xl md:text-5xl font-normal mb-8 md:mb-12">Who&apos;s watching?</h1>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                {profiles.map((profile) => (
                    <div
                        key={profile.id}
                        className="group flex flex-col items-center cursor-pointer w-24 md:w-32"
                        onClick={handleProfileClick}
                    >
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white mb-4 transition-all duration-200">
                            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-gray-400 group-hover:text-white text-lg md:text-xl text-center transition-colors duration-200">
                            {profile.name}
                        </span>
                    </div>
                ))}
            </div>

            <button className="mt-16 md:mt-24 border border-gray-400 text-gray-400 px-8 py-2 hover:border-white hover:text-white transition duration-200 uppercase tracking-widest text-sm md:text-base">
                Manage Profiles
            </button>
        </div>
    );
};

export default Profiles;
