const About = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-20 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-100">About Me</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Frontend Section */}
          <div className="p-8 rounded-xl shadow-lg transition-transform transform hover:scale-105 bg-gradient-to-r from-purple-400 to-pink-400 text-white">
            <h3 className="text-2xl font-semibold mb-4">Frontend</h3>
            <p className="leading-relaxed">
              I specialize in creating interactive and responsive user interfaces. 
              My focus is on delivering seamless user experiences and modern designs that adapt beautifully across devices.
            </p>
          </div>

          {/* Backend Section */}
          <div className="p-8 rounded-xl shadow-lg transition-transform transform hover:scale-105 bg-gradient-to-r from-blue-400 to-teal-400 text-white">
            <h3 className="text-2xl font-semibold mb-4">Backend</h3>
            <p className="leading-relaxed">
              I build efficient and scalable backend systems that power web applications. 
              My work ensures secure data handling, smooth server communication, and robust application architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
