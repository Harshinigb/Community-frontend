import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import AchievementsPreview from "../components/AchievementsPreview";
import ProjectsPreview from "../components/ProjectsPreview";
import JoinPreview from "../components/JoinPreview";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <AchievementsPreview />
        <ProjectsPreview />
        <JoinPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
