import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchProjects } from "../services/api";
import "./Projects.css";
const Projects = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects()
      .then(setData)
      .catch((err) => console.log(err));
  }, []);

  return (
    <section id="projects" className="py-20  custom-padding bg-white md:py-28">
      <div className="px-6 mx-auto max-w-7xl md:px-12">
        {/* Section Header */}
        <div className="mb-14 mt-14">
          <h2 className=" custom-padding2 mb-5 text-3xl font-bold text-gray-900 md:text-4xl lg:text-[42px]">
            {data?.sectionTitle}
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data?.projects?.map((project) => (
            <div
              key={project.id}
              onClick={() => navigate(`/projects/${project.id}`)}
              className="overflow-hidden transition-all duration-300 bg-white cursor-pointer group hover:shadow-lg rounded-xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="pt-4 pb-2">
                <p className="text-sm text-gray-400">{project.location}</p>
                <h3 className="mt-1 text-lg font-bold text-gray-900">
                  {project.title}
                </h3>
                <span className="inline-block px-3 py-1 mt-2 text-xs font-semibold text-amber-700 bg-amber-100 rounded">
                  {project.status}
                </span>
                <p className="mt-2 text-sm text-gray-500">{project.area}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => navigate("/projects")}
            className="w-23 px-10 py-3 text-sm font-bold text-white bg-amber-500 rounded-full hover:bg-amber-600 transition-all shadow-lg hover:shadow-amber-500/30 cursor-pointer"
          >
            View More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
