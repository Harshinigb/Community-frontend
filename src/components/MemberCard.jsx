import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin } from "lucide-react";

const MemberCard = ({ member, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border hover:border-accent/30 hover:shadow-xl transition-all duration-300"
    >
      {/* Photo */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Social Links Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
          {member.github && (
            <motion.a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Github size={14} />
            </motion.a>
          )}
          {member.linkedin && (
            <motion.a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Linkedin size={14} />
            </motion.a>
          )}
        </div>

        {/* Availability Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              member.availability === "Active"
                ? "bg-accent/90 text-accent-foreground"
                : "bg-muted/90 text-muted-foreground"
            }`}
          >
            {member.availability}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-base text-foreground mb-0.5">
          {member.name}
        </h3>
        <p className="text-xs text-accent font-medium mb-2.5">{member.role}</p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1 mb-3">
          {member.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-1.5 py-0.5 bg-secondary text-secondary-foreground text-xs rounded"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Projects */}
        <div className="pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground mb-1">Projects:</p>
          <div className="flex flex-wrap gap-1">
            {member.projects.map((project) => (
              <span key={project} className="text-xs text-foreground font-medium">
                {project}
                {member.projects.indexOf(project) !== member.projects.length - 1 && ", "}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MemberCard;