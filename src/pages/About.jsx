import { skills, experiences, hackathons, education } from "../constants";
import CTA from "../components/CTA";

const TimelineSection = ({ title, intro, items }) => (
  <div className="py-12">
    <h3 className="subhead-text">{title}</h3>

    {intro && (
      <p className="mt-4 text-slate-500 leading-relaxed">{intro}</p>
    )}

    <div className="mt-8 flex flex-col gap-8">
      {items.map((item) => (
        <div key={`${item.heading}-${item.date}`} className="flex flex-col">
          <h4 className="text-xl font-semibold text-black">{item.heading}</h4>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {item.subtitle}
          </p>
          <p className="mt-1 text-xs text-slate-500">{item.date}</p>

          {item.points?.length > 0 && (
            <ul className="list-disc ml-5 mt-3 space-y-1.5">
              {item.points.map((point, i) => (
                <li
                  key={i}
                  className="text-sm text-slate-600 leading-relaxed"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}

          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-sm text-blue-600 font-semibold inline-block w-fit hover:underline"
            >
              View Certificate →
            </a>
          )}
        </div>
      ))}
    </div>
  </div>
);

const About = () => {
  const hackathonItems = hackathons.map((item) => ({
    heading: item.title,
    subtitle: item.organizer,
    date: item.date,
    points: item.points,
    link: item.link,
  }));

  const experienceItems = experiences.map((item) => ({
    heading: item.title.trim(),
    subtitle: item.company_name,
    date: item.date,
    points: item.points,
    link: item.link,
  }));

  const educationItems = education.map((item) => ({
    heading: item.institution,
    subtitle: item.degree,
    date: item.date,
  }));

  return (
    <section className="max-container h-full">
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Gokul
        </span>{" "}

      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          Computer Science undergraduate (B.E., 2027) who builds full-stack web apps and
          AI/embedded systems, with two 2nd-place hackathon finishes. Seeking a software
          development or full-stack engineering internship.
        </p>
      </div>

      {/* SKILLS */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div
              className="flex flex-col items-center gap-3 w-24"
              key={skill.name}
            >
              <div className="block-container w-20 h-20">
                <div className="btn-back rounded-xl" />
                <div className="btn-front rounded-xl flex justify-center items-center">
                  <img
                    src={skill.imageUrl}
                    alt={skill.name}
                    className="w-1/2 h-1/2 object-contain"
                  />
                </div>
              </div>
              <p className="text-xs font-medium text-slate-500 text-center leading-snug">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-slate-200" />
      <TimelineSection title="Hackathons" items={hackathonItems} />

      <hr className="border-slate-200" />
      <TimelineSection
        title="Work Experience"
        intro="I have collaborated with diverse teams to deliver well-structured software while continuously strengthening my technical and problem-solving skills. Below is a concise summary of my key contributions."
        items={experienceItems}
      />

      <hr className="border-slate-200" />
      <TimelineSection title="Education" items={educationItems} />

      <hr className="border-slate-200" />

      <CTA />
    </section>
  );
};

export default About;
