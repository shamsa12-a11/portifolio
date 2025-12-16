import image from "../assets/profile.jpeg";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center bg-gray-900 text-white px-6 md:px-20 pt-24">
      
      {/* Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Hi, I'm Shammy Mahad
        </h1>

        <p className="text-base md:text-lg mb-6 text-gray-300">
          I am a passionate Full Stack Developer with expertise in building modern,
          responsive, and user-friendly web applications using React, Tailwind,
          Node.js, Express, and MongoDB.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="bg-white text-gray-900 px-6 py-3 rounded font-semibold hover:bg-gray-200 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-gray-900 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          src={image}
          alt="Shammy Mahad"
          className="w-56 h-56 md:w-80 md:h-80 rounded-full object-cover shadow-lg"
        />
      </div>

    </section>
  );
};

export default Hero;
