import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 md:px-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">contact</h2>
        <p className="text-gray-400 mb-10">
          Feel free to reach out through any of my social platforms.
        </p>

        <div className="flex justify-center gap-6">
          {/* GitHub */}
          <a
            href="https://github.com/shamsa12-a11"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition"
          >
            <FaGithub size={24} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shamyy-mahad-abdulahi-4bb43237a/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition"
          >
            <FaLinkedin size={24} />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/252682584947"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition"
          >
            <FaWhatsapp size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
