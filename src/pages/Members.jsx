import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeader from "../components/SectionHeader";
import MemberCard from "../components/MemberCard";
import FloatingParticles from "../components/FloatingParticles";
import AnimatedCounter from "../components/AnimatedCounter";
import { members, roles, skills } from "../data/members";
import { Users, Code, Sparkles, Heart } from "lucide-react";

const Members = () => {
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState("All");

  const filteredMembers = members.filter((member) => {
    const roleMatch = selectedRole === "All" || member.role === selectedRole;
    const skillMatch = selectedSkill === "All" || member.skills.includes(selectedSkill);
    return roleMatch && skillMatch;
  });

  const stats = [
    { icon: Users, label: "Team Members", value: members.length },
    { icon: Code, label: "Unique Skills", value: skills.length - 1 },
    { icon: Sparkles, label: "Active Members", value: members.filter(m => m.availability === "Active").length },
    { icon: Heart, label: "Projects Built", value: [...new Set(members.flatMap(m => m.projects))].length },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding-sm bg-gradient-hero bg-hero-pattern relative overflow-hidden">
          <FloatingParticles count={12} />
          <div className="container-custom relative z-10">
            <SectionHeader
              badge="Our People"
              title="Community Members"
              description="Meet the talented individuals who bring diverse skills and perspectives to every project."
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
              className="flex flex-col gap-4 justify-center items-center"
            >
              {/* Role Filter */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 text-center font-medium uppercase tracking-wide">Filter by Role</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {roles.slice(0, 6).map((role) => (
                    <motion.button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        selectedRole === role
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent"
                      }`}
                    >
                      {role}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Skill Filter */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 text-center font-medium uppercase tracking-wide">Filter by Skill</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {skills.map((skill) => (
                    <motion.button
                      key={skill}
                      onClick={() => setSelectedSkill(skill)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        selectedSkill === skill
                          ? "bg-accent text-accent-foreground shadow-md"
                          : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent"
                      }`}
                    >
                      {skill}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Members Grid */}
        <section className="section-padding-sm bg-muted/30">
          <div className="container-custom">
            <AnimatePresence mode="wait">
              {filteredMembers.length > 0 ? (
                <motion.div
                  key={`${selectedRole}-${selectedSkill}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {filteredMembers.map((member, index) => (
                    <MemberCard key={member.id} member={member} index={index} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                    <Users size={28} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-lg">
                    No members found for the selected filters.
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

export default Members;