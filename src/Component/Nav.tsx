import logo from '../assets/logo-text.png';

const Nav = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
            <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3 md:px-6 lg:px-8">

                {/* Logo */}
                <a href="#" className="shrink-0">
                    <img
                        src={logo}
                        alt="Logo"
                        className="h-10 w-auto object-contain md:h-12"
                    />
                </a>

                {/* Navigation Links */}
                <ul className="hidden items-center gap-7 lg:flex">
                    {['Home', 'Technologies', 'Projects', 'About', 'Contact'].map(
                        (item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    className={`relative py-2 text-sm font-medium transition-colors duration-300 ${
                                         item === 'Home'
                                        ? 'text-pink-500'
                                        : 'text-gray-600 hover:text-pink-500'
                                        }`}
                                >
                                    {item}
                                </a>
                            </li>
                        )
                    )}
                </ul>

                {/* Buttons */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <button className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 transition-all duration-300 hover:bg-gray-100 hover:text-pink-500 sm:px-4">
                        Sign In
                    </button>

                    <button className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-200 active:translate-y-0 sm:px-5">
                        Sign Up
                    </button>
                </div>

            </div>
        </nav>
    );
};

export default Nav;
