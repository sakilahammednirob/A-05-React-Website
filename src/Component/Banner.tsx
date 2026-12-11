import banner from '../assets/banner-stack.png';

const Banner = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
            {/* Background Glow */}
            <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"></div>
            <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>

            <div className="container relative mx-auto flex min-h-[600px] flex-col items-center justify-between gap-12 px-5 py-16 md:px-8 lg:flex-row lg:py-20">

                {/* Left Content */}
                <div className="z-10 max-w-2xl text-center lg:text-left">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
                        Discover Your Perfect Tech Stack
                    </div>

                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                        Build Your Ideal
                        <span className="mt-2 block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            Development Stack
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0">
                        Explore frontend, backend, database, and tooling options.
                        Compare powerful technologies side by side and build the
                        perfect stack for your next big idea.
                    </p>

                    {/* Buttons */}
                    <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                        <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-400 hover:shadow-blue-500/40">
                            Explore Technologies
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </button>

                        <button className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10">
                            Learn More
                        </button>
                    </div>

                    {/* Feature Highlights */}
                    <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-4 text-sm text-slate-300 lg:justify-start">
                        <div className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span>
                            Frontend & Backend
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span>
                            Side-by-Side Comparison
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-emerald-400">✓</span>
                            Developer-Friendly
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative z-10 w-full max-w-xl lg:w-1/2">
                    <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl"></div>

                    <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-5">
                        <div className="overflow-hidden rounded-2xl bg-slate-800/40">
                            <img
                                src={banner}
                                alt="Development technology stack illustration"
                                className="h-auto w-full object-contain transition-transform duration-500 hover:scale-105"
                            />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-5 left-5 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur-md sm:left-0">
                            <p className="text-xs font-medium text-slate-400">
                                YOUR NEXT PROJECT
                            </p>
                            <p className="mt-1 font-bold text-white">
                                Plan. Compare. Build.
                            </p>
                        </div>

                        <div className="absolute -right-2 -top-4 rounded-xl border border-blue-400/20 bg-slate-900/90 px-4 py-3 shadow-lg backdrop-blur-md sm:-right-5">
                            <p className="text-sm font-semibold text-blue-300">
                                ⚡ Smart Tech Choices
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Banner;
