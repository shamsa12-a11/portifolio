import image from "../assets/profile.jpeg"

const Hero = () => {
  return (
    <section className="h-screen flex items-center bg-gray-900 text-white px-6 md:px-20 pt-10">
      {/* Left side: Text */}
      <div className="md:w-1/2 flex flex-col justify-center">
        <h1 className="text-5xl font-bold mb-6">Hi, I'm Shammy Mahad</h1>
        <p className="text-lg mb-6">
          I am a passionate Full Stack Developer with expertise in building modern, responsive, and user-friendly web applications. 
          My experience spans both frontend and backend development, using technologies like React, Tailwind CSS, Node.js, Express, and MongoDB. 
        </p>
        <div className="flex gap-4">
          <a href="#projects" className="bg-white text-gray-900 px-6 py-3 rounded font-semibold hover:bg-gray-200 transition">
            View Projects
          </a>
          <a href="#contact" className="border border-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-gray-900 transition">
            Contact Me
          </a>
        </div>
      </div>

      {/* Right side: Image */}
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img 
          src={image} 
          alt="Shammy Mahad" 
          className="w-80 h-80  object-cover shadow-lg"
        />
      </div>
    </section>
  );
};

export default Hero;
