import food from "../assets/food.png";
import deco from "../assets/deco.png";
import mahmah from "../assets/mahmah.png";
import calendar from "../assets/calendar.png";


const projects = [
  {
    title: "Interior Design",
    image: deco,
    live: "https://decortionproject.vercel.app/",
    code: "https://github.com/shamsa12-a11/decortion",
  },
  {
    title: "Food Website",
    image: food,
    live: "https://foodproject-nu.vercel.app/",
    code: "https://github.com/shamsa12-a11/food",
  },
  {
    title: "somali quotes",
    image: mahmah,
    live: "https://mahmah.vercel.app/",
    code: "https://github.com/shamsa12-a11/mahmah",
  },
  {
    title: "calendar",
    image: calendar,
    live: "https://calendarproject-mu.vercel.app/",
    code: "https://github.com/shamsa12-a11/calendar",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 md:px-20 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-gray-100 text-center">
          My Projects
        </h2>

        {/* GRID – 2 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
            >
              {/* IMAGE */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />

              {/* GRADIENT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* CONTENT */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 px-3 py-1 text-sm rounded hover:bg-green-500 transition"
                  >
                    Live
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 px-3 py-1 text-sm rounded hover:bg-gray-700 transition"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
