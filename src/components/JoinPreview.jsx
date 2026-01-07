import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Users, Briefcase, CheckCircle } from "lucide-react";

const JoinPreview = () => {
  const benefits = [
    { icon: Users, text: "Work with passionate builders" },
    { icon: Briefcase, text: "Real project experience" },
    { icon: FileText, text: "Portfolio-worthy contributions" },
    { icon: CheckCircle, text: "Mentorship & growth" },
  ];

  const processSteps = [
    { step: "01", title: "Submit Application", description: "Share your skills and motivations" },
    { step: "02", title: "Portfolio Review", description: "We assess your potential fit" },
    { step: "03", title: "Team Allocation", description: "Join a project matching your skills" },
    { step: "04", title: "Start Building", description: "Contribute to real-world impact" },
  ];

  return (
    <section className="section-padding bg-muted/30 overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
              Join Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Ready to Build Something{" "}
              <span className="text-gradient">Meaningful?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Join a community of intentional builders who ship real products. 
              Whether you're a developer, designer, or domain expert, there's a place for you here.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon size={20} className="text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/join">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 bg-gradient-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
              >
                Apply to Join
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Right - Process Steps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="space-y-4">
              {processSteps.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-accent/50 transition-colors"
                >
                  <span className="text-3xl font-display font-bold text-accent/30">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-display font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JoinPreview;
