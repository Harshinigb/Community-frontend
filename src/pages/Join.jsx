import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeader from "../components/SectionHeader";
import FloatingParticles from "../components/FloatingParticles";
import {
  Upload,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  FileText,
  Users,
  Briefcase,
  Sparkles
} from "lucide-react";

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI/ML Engineer",
  "UI/UX Designer",
  "DevOps Engineer",
  "Data Scientist",
  "Product Manager",
  "Mobile Developer",
  "Other"
];

const benefits = [
  { icon: Users, title: "Collaborate", description: "Work with passionate builders" },
  { icon: Briefcase, title: "Real Experience", description: "Production-ready projects" },
  { icon: FileText, title: "Portfolio Growth", description: "Portfolio-worthy work" },
  { icon: Sparkles, title: "Mentorship", description: "Learn from experts" }
];

const Join = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    roles: [],
    otherRole: "",
    github: "",
    linkedin: "",
    motivation: "",
    resume: null
  });

  const handleRoleToggle = (role) => {
    setFormData((prev) => ({
      ...prev,
      roles: prev.roles.includes(role)
        ? prev.roles.filter((r) => r !== role)
        : [...prev.roles, role]
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setFormData((prev) => ({ ...prev, resume: file }));
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      formData.roles.length === 0 ||
      !formData.github ||
      !formData.linkedin
    ) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    if (formData.roles.includes("Other") && !formData.otherRole) {
      toast({
        title: "Please specify your role",
        description: "You selected 'Other'. Please specify it.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        interestedRole: formData.roles.includes("Other")
          ? formData.otherRole
          : formData.roles.join(", "),
        role: formData.roles.join(", "),
        githubProfile: formData.github,
        linkedinProfile: formData.linkedin,
        motivation: formData.motivation || ""
      };

      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbxfQxECZLt6XzmDRo2Iv-QD_s45-YaXXKzCPM5XU8ireR6JdZJJ4zGpBh17t557eddz/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await res.json();

      if (!result.success) {
        throw new Error(result.error || "Submission failed");
      }

      toast({
        title: "Application Submitted! 🎉",
        description: "We'll review your application and get back to you soon."
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        roles: [],
        otherRole: "",
        github: "",
        linkedin: "",
        motivation: "",
        resume: null
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Submission failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding-sm bg-gradient-hero bg-hero-pattern relative overflow-hidden">
          <FloatingParticles count={15} />
          <div className="container-custom relative z-10">
            <SectionHeader
              badge="Join Us"
              title="Become a Hack-Hunter"
              description="Ready to build impactful projects with a community of intentional creators?"
              compact
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="text-center p-4 bg-card/60 backdrop-blur-sm rounded-xl border border-border/50"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-2">
                    <benefit.icon size={18} className="text-accent" />
                  </div>
                  <h3 className="font-semibold text-sm">{benefit.title}</h3>
                  <p className="text-xs text-muted-foreground">{benefit.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Form */}
        <section className="section-padding-sm bg-muted/30">
          <div className="container-custom max-w-3xl">
            <motion.form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-card space-y-6"
            >
              <h3 className="font-semibold text-xl text-center">
                Application Form
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input w-full"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input w-full"
                />
              </div>

              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input w-full"
              />

              <div>
                <p className="text-sm font-medium mb-2">Interested Role</p>
                <div className="flex flex-wrap gap-2">
                  {roles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleToggle(role)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition ${
                        formData.roles.includes(role)
                          ? "bg-primary text-white"
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {formData.roles.includes("Other") && (
                <input
                  placeholder="Specify your role"
                  value={formData.otherRole}
                  onChange={(e) =>
                    setFormData({ ...formData, otherRole: e.target.value })
                  }
                  className="input w-full"
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="url"
                  placeholder="GitHub Profile"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  className="input w-full"
                />
                <input
                  type="url"
                  placeholder="LinkedIn Profile"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  className="input w-full"
                />
              </div>

              <textarea
                placeholder="Why do you want to join?"
                value={formData.motivation}
                onChange={(e) =>
                  setFormData({ ...formData, motivation: e.target.value })
                }
                className="input w-full resize-none"
                rows={4}
              />

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">
                  Upload Resume (PDF)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-primary text-white rounded-xl font-medium transition hover:opacity-90 disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Join;
