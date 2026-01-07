import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Trophy } from "lucide-react";
import { achievements } from "../data/achievements";
import AchievementCard from "./AchievementCard";
import SectionHeader from "./SectionHeader";

const AchievementsPreview = () => {
  const featuredAchievements = achievements.slice(0, 3);

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <SectionHeader
          badge="Our Wins"
          title="Achievements & Milestones"
          description="From hackathon victories to successful product launches, our community celebrates every milestone on the path to excellence."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredAchievements.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/achievements">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 px-6 py-3 bg-card text-foreground font-medium rounded-xl border border-border hover:border-accent hover:text-accent transition-colors"
            >
              <Trophy size={18} />
              View All Achievements
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsPreview;
