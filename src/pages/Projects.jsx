import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeader from "../components/SectionHeader";
import ProjectCard from "../components/ProjectCard";
import FloatingParticles from "../components/FloatingParticles";
import AnimatedCounter from "../components/AnimatedCounter";
import { completedProjects, upcomingProjects } from "../data/projects";
import { Rocket, Code2, Users, CheckCircle } from "lucide-react";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("completed");

  const projects = activeTab === "completed" ? completedProjects : upcomingProjects;

  const stats = [
    { icon: CheckCircle, label: "Completed", value: completedProjects.length },
    { icon: Rocket, label: "Upcoming", value: upcomingProjects.length },
    { icon: Code2, label: "Tech Stack", value: [...new Set(completedProjects.flatMap(p => p.stack || []))].length },
    { icon: Users, label: "Contributors", value: [...new Set(completedProjects.flatMap(p => p.team || []))].length },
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
              badge="Our Work"
              title="Projects Portfolio"
              description="From concept to production — explore the innovative solutions we've built and exciting projects in our pipeline."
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

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex justify-center"
            >
              <div className="inline-flex bg-card rounded-xl p-1 border border-border shadow-sm">
                <motion.button
                  onClick={() => setActiveTab("completed")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "completed"
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {activeTab === "completed" && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary rounded-lg shadow-md"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <CheckCircle size={16} />
                    Completed ({completedProjects.length})
                  </span>
                </motion.button>
                <motion.button
                  onClick={() => setActiveTab("upcoming")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "upcoming"
                      ? "text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {activeTab === "upcoming" && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-accent rounded-lg shadow-md"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Rocket size={16} />
                    Upcoming ({upcomingProjects.length})
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding-sm bg-muted/30">
          <div className="container-custom">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    type={activeTab}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Projects;