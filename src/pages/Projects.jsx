import { Link } from "react-router-dom";

import CTA from "../components/CTA";
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const Projects = () => {
  return (
    <section className='max-container h-full'>
      <h1 className='head-text'>
        My{" "}
        <span className='blue-gradient_text drop-shadow font-semibold'>
          Projects
        </span>
      </h1>

      <p className='text-slate-500 mt-2 leading-relaxed'>
       I’ve worked on a variety of projects that reflect my learning journey and growing technical skills. 
       Here are a few that best represent my interests and capabilities.
       Many of them are open-source, so feel free to explore the code and see how they’re built.
      </p>

      <div className='flex flex-wrap my-20 gap-16'>
        {projects.map((project) => (
          <div className='lg:w-[400px] w-full' key={project.name}>
            <div className='block-container w-12 h-12'>
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img
                  src={project.iconUrl}
                  alt={project.name}
                  className='w-1/2 h-1/2 object-contain'
                />
              </div>
            </div>

            <div className='mt-5 flex flex-col'>
              <h4 className='text-2xl font-poppins font-semibold'>
                {project.name}
              </h4>
              {project.tech && (
                <p className='mt-2 text-sm text-slate-500'>
                  <span className='font-semibold'>Tech:</span> {project.tech}
                </p>
              )}
              {Array.isArray(project.description) ? (
                project.description.map((paragraph, index) => (
                  <p key={index} className='mt-2 text-slate-500'>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className='mt-2 text-slate-500'>{project.description}</p>
              )}
              <div className='mt-5 flex flex-wrap items-center gap-6 font-poppins'>
                <div className='flex items-center gap-2'>
                  <Link
                    to={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='font-semibold text-blue-600'
                  >
                    Live Link
                  </Link>
                  <img
                    src={arrow}
                    alt='arrow'
                    className='w-4 h-4 object-contain'
                  />
                </div>

                {project.github && (
                  <div className='flex items-center gap-2'>
                    <Link
                      to={project.github}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='font-semibold text-blue-600'
                    >
                      GitHub
                    </Link>
                    <img
                      src={arrow}
                      alt='arrow'
                      className='w-4 h-4 object-contain'
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className='border-slate-200' />

      <CTA />
    </section>
  );
};

export default Projects;