import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeader from "../components/SectionHeader";
import FloatingParticles from "../components/FloatingParticles";
import { 
  Lightbulb, Users, Calendar, Clock, Send, 
  ArrowRight, Briefcase, Trophy, ExternalLink 
} from "lucide-react";
import { currentCollaborations, openTeamSlots, upcomingChallenges } from "../data/collaborations";

const tabs = [
  { id: "ideas", label: "Submit Idea", icon: Lightbulb },
  { id: "slots", label: "Open Slots", icon: Users },
  { id: "current", label: "Current Projects", icon: Briefcase },
  { id: "challenges", label: "Hackathons", icon: Trophy }
];

const Collaborate = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("ideas");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ideaForm, setIdeaForm] = useState({
    title: "",
    description: "",
    problemStatement: "",
    requiredSkills: "",
    email: ""
  });

  const handleIdeaSubmit = async (e) => {
    e.preventDefault();
    
    if (!ideaForm.title || !ideaForm.description || !ideaForm.email) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Idea Submitted for Review! 📧",
      description: "We've sent a verification email. Your idea will be reviewed after email confirmation.",
    });
    
    setIsSubmitting(false);
    setIdeaForm({
      title: "",
      description: "",
      problemStatement: "",
      requiredSkills: "",
      email: ""
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding-sm bg-gradient-hero bg-hero-pattern relative overflow-hidden">
          <FloatingParticles count={15} />
          <div className="container-custom relative z-10">
            <SectionHeader
              badge="Team Formation Hub"
              title="Collaborate & Build Together"
              description="Submit your ideas, find team members, join existing projects, and participate in upcoming challenges."
              compact
            />

            {/* Tab Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex flex-wrap justify-center gap-2"
            >
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "text-primary-foreground"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-accent"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeCollabTab"
                      className="absolute inset-0 bg-primary rounded-xl shadow-md"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <tab.icon size={16} />
                    {tab.label}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="section-padding-sm bg-muted/30">
          <div className="container-custom">
            <AnimatePresence mode="wait">
              {/* Idea Submission Tab */}
              {activeTab === "ideas" && (
                <motion.div
                  key="ideas"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="max-w-2xl mx-auto"
                >
                  <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-card">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Lightbulb size={20} className="text-accent" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-lg text-foreground">
                          Submit Your Project Idea
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Your idea will be verified via email before review
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleIdeaSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Idea Title <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          value={ideaForm.title}
                          onChange={(e) => setIdeaForm(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-sm"
                          placeholder="e.g., AI-Powered Resume Builder"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Brief Description <span className="text-destructive">*</span>
                        </label>
                        <textarea
                          value={ideaForm.description}
                          onChange={(e) => setIdeaForm(prev => ({ ...prev, description: e.target.value }))}
                          rows={2}
                          className="w-full px-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none text-sm"
                          placeholder="What does your project do?"
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Problem Statement
                          </label>
                          <textarea
                            value={ideaForm.problemStatement}
                            onChange={(e) => setIdeaForm(prev => ({ ...prev, problemStatement: e.target.value }))}
                            rows={2}
                            className="w-full px-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none text-sm"
                            placeholder="What problem does it solve?"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Required Skills
                          </label>
                          <textarea
                            value={ideaForm.requiredSkills}
                            onChange={(e) => setIdeaForm(prev => ({ ...prev, requiredSkills: e.target.value }))}
                            rows={2}
                            className="w-full px-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none text-sm"
                            placeholder="e.g., React, Python, UI/UX"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Your Email <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="email"
                          value={ideaForm.email}
                          onChange={(e) => setIdeaForm(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-sm"
                          placeholder="We'll send a verification link to this email"
                          required
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                        className="w-full flex items-center justify-center gap-2 px-8 py-3 bg-gradient-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                            />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Submit for Review
                          </>
                        )}
                      </motion.button>
                    </form>
                  </div>
                </motion.div>
              )}

              {/* Open Slots Tab */}
              {activeTab === "slots" && (
                <motion.div
                  key="slots"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {openTeamSlots.map((slot, index) => (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="bg-card rounded-2xl border border-border p-5 shadow-card hover:border-accent/50 transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                            {slot.project}
                          </span>
                          <h3 className="font-display font-semibold text-base text-foreground mt-2">
                            {slot.role}
                          </h3>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Users size={16} className="text-primary" />
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {slot.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{slot.commitment}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{slot.duration}</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/10 text-primary font-medium rounded-xl text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        Apply for Role
                        <ArrowRight size={14} />
                      </motion.button>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Current Collaborations Tab */}
              {activeTab === "current" && (
                <motion.div
                  key="current"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  {currentCollaborations.map((collab, index) => (
                    <motion.div
                      key={collab.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-card rounded-2xl border border-border p-5 md:p-6 shadow-card"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-display font-semibold text-lg text-foreground">
                            {collab.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{collab.description}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                          {collab.status}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">{collab.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${collab.progress}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-accent rounded-full"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Team:</span>
                          <div className="flex items-center">
                            {collab.team.map((member, i) => (
                              <span key={member} className="text-xs text-foreground">
                                {member}{i < collab.team.length - 1 ? ", " : ""}
                              </span>
                            ))}
                          </div>
                        </div>
                        {collab.openRoles.length > 0 && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-accent font-medium">
                              Open: {collab.openRoles.join(", ")}
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Hackathons Tab */}
              {activeTab === "challenges" && (
                <motion.div
                  key="challenges"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {upcomingChallenges.map((challenge, index) => (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="bg-card rounded-2xl border border-border p-5 shadow-card hover:border-accent/50 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                          <Trophy size={20} className="text-primary-foreground" />
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          challenge.status === "Registration Open"
                            ? "bg-accent/10 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {challenge.status}
                        </span>
                      </div>

                      <h3 className="font-display font-semibold text-base text-foreground mb-1.5">
                        {challenge.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {challenge.description}
                      </p>

                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar size={12} />
                          <span>{challenge.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Trophy size={12} className="text-accent" />
                          <span className="text-accent font-medium">{challenge.prize}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {challenge.themes?.slice(0, 3).map((theme) => (
                          <span
                            key={theme}
                            className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>

                      <motion.a
                        href={challenge.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/10 text-primary font-medium rounded-xl text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        Learn More
                        <ExternalLink size={14} />
                      </motion.a>
                    </motion.div>
                  ))}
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

export default Collaborate;