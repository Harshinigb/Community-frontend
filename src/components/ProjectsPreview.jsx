import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, FolderOpen } from "lucide-react";
import { completedProjects, upcomingProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";

const ProjectsPreview = () => {
  const featuredCompleted = completedProjects.slice(0, 2);
  const featuredUpcoming = upcomingProjects.slice(0, 2);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <SectionHeader
          badge="Our Work"
          title="Projects That Make an Impact"
          description="From AI-powered solutions to innovative platforms, we build products that solve real problems and create lasting value."
        />

        {/* Completed Projects */}
        <div className="mb-16">
          <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-accent" />
            </span>
            Completed Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredCompleted.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} type="completed" />
            ))}
          </div>
        </div>

        {/* Upcoming Projects */}
        <div className="mb-12">
          <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </span>
            Upcoming Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredUpcoming.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} type="upcoming" />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/projects">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-card text-foreground font-medium rounded-xl border border-border hover:border-accent hover:text-accent transition-colors"
            >
              <FolderOpen size={18} />
              See All Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
