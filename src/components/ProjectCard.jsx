import { motion } from "framer-motion";
import { ExternalLink, Github, Users, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project, index, type = "completed" }) => {
  const isCompleted = type === "completed";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:border-accent/30 hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              isCompleted
                ? "bg-accent text-accent-foreground"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {isCompleted ? "Completed" : "Upcoming"}
          </motion.span>
        </div>

        {/* Links for completed projects */}
        {isCompleted && (
          <div className="absolute bottom-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            {project.demoLink && (
              <motion.a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <ExternalLink size={14} />
              </motion.a>
            )}
            {project.githubLink && (
              <motion.a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Github size={14} />
              </motion.a>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-lg text-foreground mb-1.5 group-hover:text-accent transition-colors">
          {project.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        {isCompleted && project.stack && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 bg-secondary text-secondary-foreground text-xs rounded"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="px-1.5 py-0.5 text-muted-foreground text-xs">
                +{project.stack.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Required Roles for upcoming */}
        {!isCompleted && project.requiredRoles && (
          <div className="mb-3">
            <p className="text-xs text-muted-foreground mb-1.5">Looking for:</p>
            <div className="flex flex-wrap gap-1">
              {project.requiredRoles.slice(0, 3).map((role) => (
                <span
                  key={role}
                  className="px-1.5 py-0.5 bg-accent/10 text-accent text-xs rounded font-medium"
                >
                  {role}
                </span>
              ))}
              {project.requiredRoles.length > 3 && (
                <span className="px-1.5 py-0.5 text-muted-foreground text-xs">
                  +{project.requiredRoles.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between">
          {isCompleted ? (
            <>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users size={12} />
                <span className="text-xs">{project.team?.length || 0} members</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar size={12} />
                <span className="text-xs">
                  {new Date(project.completedDate).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1 text-accent">
                <Users size={12} />
                <span className="text-xs font-medium">{project.openSlots} slots open</span>
              </div>
              <Link
                to="/collaborate"
                className="text-xs font-medium text-primary hover:text-accent transition-colors flex items-center gap-1"
              >
                Apply <ArrowRight size={12} />
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;