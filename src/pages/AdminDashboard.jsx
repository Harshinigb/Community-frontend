import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { 
  LayoutDashboard, Users, FolderOpen, Trophy, Settings, 
  Plus, Edit, Trash2, Save, X, ChevronDown, LogOut,
  FileText, Calendar, Eye, EyeOff
} from "lucide-react";
import { members } from "../data/members";
import { completedProjects, upcomingProjects } from "../data/projects";
import { achievements } from "../data/achievements";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("overview");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Mock data for editing (in real app, this would be from backend)
  const [membersData, setMembersData] = useState(members);
  const [projectsData, setProjectsData] = useState([...completedProjects, ...upcomingProjects]);
  const [achievementsData, setAchievementsData] = useState(achievements);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple demo authentication
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast({
        title: "Welcome, Admin!",
        description: "You now have access to the dashboard.",
      });
    } else {
      toast({
        title: "Invalid Password",
        description: "Please enter the correct admin password.",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "members", label: "Members", icon: Users },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const stats = [
    { label: "Total Members", value: membersData.length, change: "+3 this month", color: "accent" },
    { label: "Active Projects", value: projectsData.filter(p => p.status === "upcoming").length, change: "2 launching soon", color: "primary" },
    { label: "Achievements", value: achievementsData.length, change: "+2 this quarter", color: "accent" },
    { label: "Pending Apps", value: 12, change: "5 this week", color: "destructive" },
  ];

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-hero bg-hero-pattern flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card rounded-2xl border border-border p-8 shadow-xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                <LayoutDashboard size={32} className="text-primary-foreground" />
              </div>
              <h1 className="font-display font-bold text-2xl text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">Enter password to access</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  placeholder="Enter admin password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-3 bg-gradient-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                Access Dashboard
              </motion.button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Demo password: <code className="bg-muted px-2 py-0.5 rounded">admin123</code>
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border fixed left-0 top-0 h-full z-40">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">HH</span>
            </div>
            <div>
              <h2 className="font-display font-semibold text-foreground">Hack-Hunters</h2>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Overview Section */}
        {activeSection === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div>
              <h1 className="font-display font-bold text-3xl text-foreground mb-2">
                Dashboard Overview
              </h1>
              <p className="text-muted-foreground">
                Welcome back! Here's what's happening with your community.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl border border-border p-6 shadow-card"
                >
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-display font-bold text-foreground mb-2">
                    {stat.value}
                  </p>
                  <p className={`text-xs ${
                    stat.color === "accent" ? "text-accent" : 
                    stat.color === "destructive" ? "text-destructive" : "text-primary"
                  }`}>
                    {stat.change}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-card">
              <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[
                  { action: "New member joined", detail: "Rahul Verma - DevOps Engineer", time: "2 hours ago" },
                  { action: "Project updated", detail: "NutriMama AI - Progress: 35%", time: "5 hours ago" },
                  { action: "Achievement added", detail: "Smart India Hackathon 2024 Win", time: "1 day ago" },
                  { action: "Application received", detail: "5 new join requests pending", time: "2 days ago" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="font-medium text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.detail}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Members Section */}
        {activeSection === "members" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display font-bold text-3xl text-foreground mb-2">
                  Manage Members
                </h1>
                <p className="text-muted-foreground">
                  Add, edit, or remove community members.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-xl shadow-lg"
              >
                <Plus size={18} />
                Add Member
              </motion.button>
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Member</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Role</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Status</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Projects</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {membersData.map((member) => (
                      <tr key={member.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={member.photo}
                              alt={member.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-medium text-foreground">{member.name}</p>
                              <p className="text-sm text-muted-foreground">{member.skills[0]}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">{member.role}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            member.availability === "Active"
                              ? "bg-accent/10 text-accent"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {member.availability}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">{member.projects.length}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
                              <Edit size={16} />
                            </button>
                            <button className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Projects Section */}
        {activeSection === "projects" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display font-bold text-3xl text-foreground mb-2">
                  Manage Projects
                </h1>
                <p className="text-muted-foreground">
                  Track and update project information.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-xl shadow-lg"
              >
                <Plus size={18} />
                Add Project
              </motion.button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsData.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-2xl border border-border p-5 shadow-card"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      project.status === "completed"
                        ? "bg-accent/10 text-accent"
                        : "bg-primary/10 text-primary"
                    }`}>
                      {project.status}
                    </span>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
                        <Edit size={14} />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{project.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {(project.stack || project.requiredRoles || []).slice(0, 3).map((item) => (
                      <span key={item} className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-md">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Achievements Section */}
        {activeSection === "achievements" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display font-bold text-3xl text-foreground mb-2">
                  Manage Achievements
                </h1>
                <p className="text-muted-foreground">
                  Document and celebrate community wins.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-primary text-primary-foreground font-medium rounded-xl shadow-lg"
              >
                <Plus size={18} />
                Add Achievement
              </motion.button>
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Achievement</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Type</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Date</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Members</th>
                      <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {achievementsData.map((achievement) => (
                      <tr key={achievement.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{achievement.badge}</span>
                            <p className="font-medium text-foreground line-clamp-1">{achievement.title}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-full capitalize">
                            {achievement.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {new Date(achievement.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {achievement.members?.length || 0}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
                              <Edit size={16} />
                            </button>
                            <button className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Settings Section */}
        {activeSection === "settings" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6 max-w-2xl"
          >
            <div>
              <h1 className="font-display font-bold text-3xl text-foreground mb-2">
                Settings
              </h1>
              <p className="text-muted-foreground">
                Configure your dashboard preferences.
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border p-6 shadow-card space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-4">General Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <p className="font-medium text-foreground">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive emails for new applications</p>
                    </div>
                    <button className="w-12 h-6 bg-accent rounded-full relative">
                      <span className="absolute right-1 top-1 w-4 h-4 bg-accent-foreground rounded-full" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <p className="font-medium text-foreground">Auto-approve Applications</p>
                      <p className="text-sm text-muted-foreground">Automatically approve verified emails</p>
                    </div>
                    <button className="w-12 h-6 bg-muted rounded-full relative">
                      <span className="absolute left-1 top-1 w-4 h-4 bg-muted-foreground rounded-full" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-4">Change Admin Password</h3>
                <div className="space-y-4">
                  <input
                    type="password"
                    placeholder="Current password"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl"
                  >
                    <Save size={18} />
                    Update Password
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
