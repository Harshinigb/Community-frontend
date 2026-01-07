import { motion } from "framer-motion";
import { Calendar, Users, ExternalLink } from "lucide-react";

const AchievementCard = ({ achievement, index }) => {
  const typeColors = {
    hackathon: "bg-accent text-accent-foreground",
    project: "bg-primary text-primary-foreground",
    milestone: "bg-secondary text-secondary-foreground",
    member: "bg-muted text-muted-foreground",
    startup: "bg-accent/80 text-accent-foreground",
  };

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
      <div className="relative h-40 overflow-hidden">
        <img
          src={achievement.image}
          alt={achievement.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="text-xl">{achievement.badge}</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
              typeColors[achievement.type] || typeColors.milestone
            }`}
          >
            {achievement.type}
          </span>
        </div>

        {/* Year */}
        <motion.div 
          className="absolute bottom-3 left-3"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="px-2.5 py-1 bg-card/90 backdrop-blur-sm rounded-lg text-xs font-semibold text-foreground">
            {achievement.year}
          </span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-base text-foreground mb-1.5 group-hover:text-accent transition-colors line-clamp-2">
          {achievement.title}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {achievement.description}
        </p>

        {/* Footer */}
        <div className="pt-3 border-t border-border flex items-center justify-between">
          {achievement.members && achievement.members.length > 0 && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users size={12} />
              <span className="text-xs">{achievement.members.length} members</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar size={12} />
            <span className="text-xs">
              {new Date(achievement.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Members List */}
        {achievement.members && achievement.members.length > 0 && (
          <div className="mt-2.5 pt-2.5 border-t border-border">
            <p className="text-xs text-muted-foreground line-clamp-1">
              <span className="font-medium">Contributors: </span>
              {achievement.members.join(", ")}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AchievementCard;