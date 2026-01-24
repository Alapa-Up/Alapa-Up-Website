import homelogo from '../assets/HomeLogo.png';

const Home = () => {
    return (
        <div className="font-sans flex flex-col md:flex-row items-center justify-center px-6 md:px-20 lg:px-40 py-12 md:py-24 bg-[linear-gradient(to_bottom,_#030719_0%,_#1E2C73_50%,_#030719_100%)] text-white min-h-screen">
            <div className="w-full md:w-1/2 flex justify-center items-center mb-10 md:mb-0">
                <img 
                    src={homelogo} 
                    alt="AU Logo" 
                    className="w-60 sm:w-72 md:w-80 lg:w-[450px] h-auto object-contain" 
                />
            </div>
            <div className="w-full md:w-1/2 flex flex-col items-center text-center"> 
                <div className="max-w-lg">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-10 tracking-tight leading-tight">
                        Where your ideas take flight in the cloud
                    </h1>
                    
                    <p className="text-base sm:text-lg md:text-xl mb-10 md:mb-14 text-gray-300">
                        We are young Filipino professionals providing innovative software solutions that help ideas take flight in the cloud.
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                        <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1E2C73] font-bold py-3 px-8 md:px-10 rounded-full transition-all duration-300 uppercase text-xs md:text-sm tracking-wider whitespace-nowrap">
                            Get a Quote
                        </button>
                 
                        <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1E2C73] font-bold py-3 px-8 md:px-10 rounded-full transition-all duration-300 uppercase text-xs md:text-sm tracking-wider whitespace-nowrap">
                            Projects
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home;