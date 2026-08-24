import teamPhoto from "../assets/team.jpg";

const AboutUs = () => {
  return (
    <div className="font-sans flex flex-col items-start px-6 md:px-20 lg:px-40 py-12 md:py-24 bg-[#000000] text-black min-h-screen">

      <h1 className="text-4xl md:text-5xl text-center text-white mt-6 md:mt-12 md:mb-16 tracking-tight leading-tight font-bold">
        Behind every young mind is an idea waiting for a chance to take flight
      </h1>
      
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10 w-full text-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/50 text-white transition-transform duration-300 hover:scale-105">
          <h1 className="text-xl font-bold mb-4">Our Mission</h1>
          <p>We help businesses transform ideas into fast, modern, and impactful digital experiences. </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/50 text-white transition-transform duration-300 hover:scale-105">
          <h1 className="text-xl font-bold mb-4">Our Vision</h1>
          <p>We envision a world where technology empowers creativity and drives innovation.</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/50 text-white transition-transform duration-300 hover:scale-105">
          <h1 className="text-xl font-bold mb-4">Who We Are</h1>
          <p>We are a team of passionate professionals dedicated to delivering exceptional digital solutions.</p>
        </div>
      </div>

        <div className="w-full flex justify-center mt-4">
          <img
            src={teamPhoto}
            alt="Our Team"
            className="w-full max-w-lg rounded-2xl justify-center items-center mt-12 md:mt-24 shadow-lg transition-transform duration-300 hover:scale-105"
          />
        </div>

      </div>
  );

}
export default AboutUs;