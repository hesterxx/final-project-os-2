import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import profilecardImg from "../assets/branding.png";
import GymImg from "../assets/e-commerce.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Profle Card",
      description:
        "The Profile Card is a reusable React component designed to elegantly display user information in a compact, visually appealing format. It highlights key details such as name, role, contact links, and a profile image, making it perfect for portfolios, dashboards, or social apps.",
      image: GymImg,
      link: "https://github.com/hesterxx/act-1--APPSDEV-",
      tech: ["React", "CSS"],
    },
    {
      title: "Techno Shop",
      description:
        "The E‑Commerce Web Application is a modern, responsive shopping platform built with React and styled using Tailwind CSS. It integrates external APIs to fetch product data dynamically, ensuring a seamless and scalable shopping experience.",
      image: profilecardImg,
      link: "https://github.com/hesterxx/IM2-act-2-",
      tech: ["React", "Tailwind"],
    },
    
  ];

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#DC143C]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-[#E63946]/15 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl space-y-20">
        {/* Header */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#E63946]/30 bg-[#E63946]/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E63946]" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E63946]">Portfolio</p>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-[#fef5f5]">
            Projects & <span className="bg-gradient-to-r from-[#DC143C] to-[#E63946] text-transparent bg-clip-text">Case Studies</span>
          </h1>

          <p className="text-lg text-[#c9a9a9] max-w-2xl mx-auto">
            A curated selection of projects that showcase my design thinking, technical skills, and development approach.
          </p>
        </motion.div>

        {/* Projects Grid - New Alternating Layout */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`group grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
            >
              {/* Image Section */}
              <div className="relative rounded-2xl overflow-hidden border border-[#6a3a3a] h-80 bg-[#3c1414]">
                <div className="absolute -inset-8 bg-gradient-to-br from-[#DC143C]/20 to-[#E63946]/10 rounded-3xl blur-3xl" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0f] via-transparent to-transparent opacity-40" />
              </div>

              {/* Content Section */}
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  {/* Number Badge */}
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#DC143C] to-[#E63946] text-[#fef5f5] font-bold">
                    {index + 1}
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold text-[#fef5f5] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#DC143C] group-hover:to-[#E63946] transition-all">
                    {project.title}
                  </h3>

                  <p className="text-[#c9a9a9] text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-[#DC143C]/10 to-[#E63946]/10 border border-[#DC143C]/30 text-[#DC143C] text-sm font-semibold hover:border-[#DC143C]/70 hover:bg-[#DC143C]/20 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Link Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-[#DC143C] bg-gradient-to-r from-[#DC143C] to-[#B01030] px-6 py-3 text-sm font-bold text-[#fef5f5] shadow-lg shadow-[#DC143C]/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#DC143C]/70 w-fit"
                >
                  View on GitHub
                  <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#6a3a3a] bg-gradient-to-br from-[#3c1414] to-[#6a3a3a] p-12 text-center space-y-6 mt-20"
        >
          <h2 className="text-3xl font-bold text-[#fef5f5]">Want to see more?</h2>
          <p className="text-[#c9a9a9] text-lg">Check out my GitHub for more projects and contributions.</p>
          <a
            href="https://github.com/hesterxx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E63946] bg-gradient-to-r from-[#E63946] to-[#DC143C] px-8 py-3 text-sm font-bold text-[#fef5f5] shadow-lg shadow-[#E63946]/40 transition-all duration-300 hover:scale-105"
          >
            Visit GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
