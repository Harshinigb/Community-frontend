import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeader from "../components/SectionHeader";
import AchievementCard from "../components/AchievementCard";
import FloatingParticles from "../components/FloatingParticles";
import AnimatedCounter from "../components/AnimatedCounter";
import { achievements, achievementTypes, achievementYears } from "../data/achievements";
import { Trophy, Star, Zap, Award } from "lucide-react";

const Achievements = () => {
  const [selectedType, setSelectedType] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  const filteredAchievements = achievements.filter((achievement) => {
    const typeMatch = selectedType === "All" || achievement.type === selectedType;
    const yearMatch = selectedYear === "All" || achievement.year === Number(selectedYear);
    return typeMatch && yearMatch;
  });

  // Stats
  const stats = [
    { icon: Trophy, label: "Hackathons Won", value: achievements.filter(a => a.type === "hackathon").length },
    { icon: Star, label: "Projects Launched", value: achievements.filter(a => a.type === "project").length },
    { icon: Zap, label: "Milestones Hit", value: achievements.filter(a => a.type === "milestone").length },
    { icon: Award, label: "Total Achievements", value: achievements.length },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding-sm bg-gradient-hero bg-hero-pattern relative overflow-hidden">
          <FloatingParticles count={15} />
          <div className="container-custom relative z-10">
            <SectionHeader
              badge="Our Journey"
              title="Achievements & Milestones"
              description="Every hackathon win, every successful launch, every milestone — documented memories of our collective growth."
              compact
            />

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-card/60 backdrop-blur-sm rounded-xl p-4 text-center border border-border/50 shadow-sm"
                >
                  <stat.icon size={20} className="text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">
                    <AnimatedCounter end={stat.value} duration={1.5} />
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              {/* Type Filter */}
              <div className="flex flex-wrap justify-center gap-1.5">
                {achievementTypes.map((type) => (
                  <motion.button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${
                      selectedType === type
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent"
                    }`}
                  >
                    {type}
                  </motion.button>
                ))}
              </div>

              {/* Year Filter */}
              <div className="flex flex-wrap justify-center gap-1.5">
                {achievementYears.map((year) => (
                  <motion.button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedYear === year
                        ? "bg-accent text-accent-foreground shadow-md"
                        : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent"
                    }`}
                  >
                    {year}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Achievements Grid */}
        <section className="section-padding-sm bg-muted/30">
          <div className="container-custom">
            <AnimatePresence mode="wait">
              {filteredAchievements.length > 0 ? (
                <motion.div
                  key={`${selectedType}-${selectedYear}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {filteredAchievements.map((achievement, index) => (
                    <AchievementCard key={achievement.id} achievement={achievement} index={index} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                    <Trophy size={28} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-lg">
                    No achievements found for the selected filters.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Achievements;