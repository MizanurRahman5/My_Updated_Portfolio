import React from "react";

const stats = [
  {
    number: "3+",
    title: "Years of",
    subtitle: "experience.",
  },
  {
    number: "50+",
    title: "Completed",
    subtitle: "projects.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "Next.js",
  "Figma",
];

const services = [
  {
    icon: "▣",
    title: "UI / UX",
    subtitle: "Designer.",
    projects: "25+ Projects.",
  },
  {
    icon: ">_",
    title: "Front End",
    subtitle: "Developer.",
    projects: "40+ Projects.",
    featured: true,
  },
  {
    icon: "ϟ",
    title: "Web",
    subtitle: "Developer.",
    projects: "30+ Projects.",
  },
];

const ExperienceSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#050b18] text-white">
      
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto w-[90%] container py-24 lg:py-28">

        {/* ================= TOP CONTENT ================= */}
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">

          {/* LEFT - STATS */}
          <div className="relative min-h-[240px]">

            {/* Background Script */}
            <div className="pointer-events-none absolute -left-3 -top-8 select-none whitespace-nowrap font-[cursive] text-[60px] font-bold italic text-slate-600/10 sm:text-[75px]">
              Experience
            </div>

            <div className="relative z-10 flex gap-12 pt-16 sm:gap-20">

              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col">

                  <span className="bg-gradient-to-r from-[#00bfff] to-[#1769ff] bg-clip-text text-4xl font-bold text-transparent sm:text-[42px]">
                    {stat.number}
                  </span>

                  <span className="mt-4 text-lg font-medium leading-relaxed text-slate-400 sm:text-xl">
                    {stat.title}
                    <br />
                    {stat.subtitle}
                  </span>

                </div>
              ))}

            </div>
          </div>


          {/* RIGHT - PROBLEM SOLVER */}
          <div className="max-w-[690px]">

            <span className="mb-5 block text-[10px] font-semibold tracking-[3px] text-blue-400">
              / PROBLEM SOLVER
            </span>

            <h2 className="text-2xl font-medium leading-[1.45] text-white sm:text-[27px]">
              I enjoy solving problems with clean
              <br className="hidden sm:block" />
              scalable solutions. I have a genuine
              <br className="hidden sm:block" />
              passion for modern web experiences.
            </h2>

            <p className="mt-6 max-w-[630px] text-sm leading-[1.9] text-slate-500">
              I’m a Front End Developer focused on creating
              modern, responsive and user-friendly digital
              experiences. I love turning ideas into clean,
              scalable and real-world solutions.
            </p>

          </div>
        </div>


        {/* ================= TECHNOLOGY ROW ================= */}
        <div className="my-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 border-y border-white/[0.07] py-9 sm:gap-x-16">

          {technologies.map((tech, index) => (
            <span
              key={index}
              className="cursor-default text-lg font-bold text-slate-600 transition duration-300 hover:text-blue-400 sm:text-xl"
            >
              {tech}
            </span>
          ))}

        </div>


        {/* ================= SERVICE CARDS ================= */}
        <div className="mx-auto grid container gap-7 md:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={index}
              className={`
                group relative min-h-[260px] border p-9
                transition-all duration-300
                ${
                  service.featured
                    ? `
                      border-blue-400/40
                      bg-gradient-to-br from-[#155dff] to-[#183fd0]
                      shadow-[0_20px_60px_rgba(0,70,255,0.20)]
                    `
                    : `
                      border-blue-300/[0.08]
                      bg-[#111a2b]
                      hover:-translate-y-2
                      hover:border-blue-500/40
                      hover:shadow-[0_15px_50px_rgba(0,74,180,0.15)]
                    `
                }
              `}
            >

              {/* Icon */}
              <div
                className={`
                  mb-7 text-2xl
                  ${
                    service.featured
                      ? "text-white"
                      : "text-blue-400"
                  }
                `}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-[22px] font-medium leading-[1.4]">
                {service.title}
                <br />
                {service.subtitle}
              </h3>

              {/* Projects */}
              <p
                className={`
                  mt-6 text-xs
                  ${
                    service.featured
                      ? "text-white/70"
                      : "text-slate-500"
                  }
                `}
              >
                {service.projects}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;