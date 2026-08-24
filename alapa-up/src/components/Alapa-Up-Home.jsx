import homelogo from '../assets/gumana.png';

const Home = () => {
    return (
        <div className="font-sans flex flex-col justify-center items-center px-6 md:px-16 lg:px-24 text-slate-800 min-h-[calc(100vh-100px)] -mt-6 md:-mt-10">
            
            <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-7xl gap-8 md:gap-12">
                
                <div className="w-full md:w-1/2 flex justify-center items-center">
                    <img 
                        src={homelogo} 
                        alt="AU Logo" 
                        className="w-56 sm:w-64 md:w-80 lg:w-[420px] h-auto object-contain" 
                    />
                </div>

                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left"> 
                    <div className="max-w-lg">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 tracking-tight leading-tight text-slate-900">
                            We Build Digital Experiences That Move Businesses Forward.
                        </h1>
                        
                        <p className="text-base sm:text-lg mb-6 md:mb-8 text-slate-600">
                            From thoughtful design to seamless development, we create websites that look great, perform smoothly, and are built around your goals.
                        </p>
                        
                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                            <button className="border-2 border-[#1E2C73] text-[#1E2C73] hover:bg-[#08082A] hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 uppercase text-xs md:text-sm tracking-wider whitespace-nowrap">
                                Get a Quote
                            </button>
                     
                            <button className="bg-transparent border-2 border-[#1E2C73] text-[#1E2C73] hover:bg-[#08082A] hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 uppercase text-xs md:text-sm tracking-wider whitespace-nowrap">
                                Projects
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Home;