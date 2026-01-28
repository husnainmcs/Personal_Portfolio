import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit2, Trash2, LogOut, Mail, Eye, Home, Github, Linkedin, ExternalLink } from "lucide-react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

const SKILL_CATEGORIES = ["Frontend", "Backend", "Databases", "DevOps", "AI"];
const PROJECT_CATEGORIES = ["Full-Stack", "Frontend", "Backend", "AI", "Mobile"];

export default function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem("adminAuthenticated") === "true";
  });
  const [activeTab, setActiveTab] = useState<"profile" | "projects" | "skills" | "messages">("profile");

  // Profile data
  const { data: profile, refetch: refetchProfile } = trpc.portfolio.profile.get.useQuery();
  const updateProfileMutation = trpc.portfolio.profile.update.useMutation({
    onSuccess: () => {
      toast.success("Profile updated successfully");
      refetchProfile();
    },
    onError: () => toast.error("Failed to update profile"),
  });
  const [profileForm, setProfileForm] = useState<any>({});

  // Sync profile data to form when loaded
  useEffect(() => {
    if (profile) {
      setProfileForm(profile);
    }
  }, [profile]);

  // Projects data
  const { data: projects = [], refetch: refetchProjects } = trpc.portfolio.projects.list.useQuery();
  const createProjectMutation = trpc.portfolio.projects.create.useMutation({
    onSuccess: () => {
      toast.success("Project created successfully");
      refetchProjects();
      setProjectForm({ title: "", description: "", shortDescription: "", category: "Full-Stack", techStack: "", githubUrl: "", liveUrl: "" });
    },
    onError: () => toast.error("Failed to create project"),
  });
  const updateProjectMutation = trpc.portfolio.projects.update.useMutation({
    onSuccess: () => {
      toast.success("Project updated successfully");
      refetchProjects();
      setEditingProject(null);
    },
  });
  const deleteProjectMutation = trpc.portfolio.projects.delete.useMutation({
    onSuccess: () => {
      toast.success("Project deleted successfully");
      refetchProjects();
    },
  });
  const [projectForm, setProjectForm] = useState({ title: "", description: "", shortDescription: "", category: "Full-Stack", techStack: "", githubUrl: "", liveUrl: "" });
  const [editingProject, setEditingProject] = useState<number | null>(null);

  // Skills data
  const { data: skills = [], refetch: refetchSkills } = trpc.portfolio.skills.list.useQuery();
  const createSkillMutation = trpc.portfolio.skills.create.useMutation({
    onSuccess: () => {
      toast.success("Skill added successfully");
      refetchSkills();
      setSkillForm({ name: "", category: "Frontend", proficiency: 80 });
    },
    onError: () => toast.error("Failed to add skill"),
  });
  const deleteSkillMutation = trpc.portfolio.skills.delete.useMutation({
    onSuccess: () => {
      toast.success("Skill deleted successfully");
      refetchSkills();
    },
  });
  const [skillForm, setSkillForm] = useState({ name: "", category: "Frontend", proficiency: 80 });

  // Contact messages
  const { data: messages = [], refetch: refetchMessages } = trpc.portfolio.contact.list.useQuery(undefined, {
    enabled: isAdminAuthenticated,
  });
  const markAsReadMutation = trpc.portfolio.contact.markAsRead.useMutation({
    onSuccess: () => refetchMessages(),
  });

  // Admin authentication
  const handleAdminLogin = () => {
    if (adminPassword === "admin123") {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem("adminAuthenticated", "true");
      toast.success("Admin access granted");
    } else {
      toast.error("Invalid password");
    }
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem("adminAuthenticated");
    if (isAuthenticated) {
      logout();
    }
    setLocation("/");
  };

  // Show login screen if not authenticated
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700 p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
          <p className="text-slate-400 mb-6 text-center">Enter admin password to access the dashboard</p>
          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Enter admin password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
              className="bg-slate-700 border-slate-600 text-white"
            />
            <Button onClick={handleAdminLogin} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Unlock Dashboard
            </Button>
            <p className="text-xs text-slate-500 text-center">Default password: admin123</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-slate-400">Manage your portfolio content</p>
          </div>
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline" className="border-slate-600 gap-2">
                <Home className="w-4 h-4" />
                View Site
              </Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="border-slate-600 gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex gap-4 mb-8 border-b border-slate-700 overflow-x-auto">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 font-medium transition whitespace-nowrap ${activeTab === "profile" ? "text-blue-400 border-b-2 border-blue-400" : "text-slate-400 hover:text-slate-300"}`}
          >
            Profile Settings
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2 font-medium transition whitespace-nowrap ${activeTab === "projects" ? "text-blue-400 border-b-2 border-blue-400" : "text-slate-400 hover:text-slate-300"}`}
          >
            Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab("skills")}
            className={`px-4 py-2 font-medium transition whitespace-nowrap ${activeTab === "skills" ? "text-blue-400 border-b-2 border-blue-400" : "text-slate-400 hover:text-slate-300"}`}
          >
            Skills ({skills.length})
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`px-4 py-2 font-medium transition whitespace-nowrap ${activeTab === "messages" ? "text-blue-400 border-b-2 border-blue-400" : "text-slate-400 hover:text-slate-300"}`}
          >
            Messages ({messages.filter((m: any) => !m.read).length} new)
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
            <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input value={profileForm.name || ""} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="bg-slate-700 border-slate-600" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <Input value={profileForm.title || ""} onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })} className="bg-slate-700 border-slate-600" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Tagline</label>
                <Input value={profileForm.tagline || ""} onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="Building modern web experiences..." />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Summary</label>
                <Textarea value={profileForm.summary || ""} onChange={(e) => setProfileForm({ ...profileForm, summary: e.target.value })} rows={4} className="bg-slate-700 border-slate-600" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input value={profileForm.location || ""} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="Pakistan / Remote" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Years of Experience</label>
                <Input type="number" value={profileForm.yearsOfExperience || ""} onChange={(e) => setProfileForm({ ...profileForm, yearsOfExperience: parseInt(e.target.value) || 0 })} className="bg-slate-700 border-slate-600" />
              </div>

              <div className="md:col-span-2 border-t border-slate-700 pt-6 mt-2">
                <h3 className="text-lg font-semibold mb-4">Contact & Social Links</h3>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" value={profileForm.email || ""} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input value={profileForm.phone || ""} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="+92 300 1234567" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">GitHub URL</label>
                <Input value={profileForm.github || ""} onChange={(e) => setProfileForm({ ...profileForm, github: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="https://github.com/username" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">LinkedIn URL</label>
                <Input value={profileForm.linkedin || ""} onChange={(e) => setProfileForm({ ...profileForm, linkedin: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="https://linkedin.com/in/username" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Twitter URL</label>
                <Input value={profileForm.twitter || ""} onChange={(e) => setProfileForm({ ...profileForm, twitter: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="https://twitter.com/username" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CV/Resume URL</label>
                <Input value={profileForm.cvUrl || ""} onChange={(e) => setProfileForm({ ...profileForm, cvUrl: e.target.value })} className="bg-slate-700 border-slate-600" placeholder="https://example.com/cv.pdf" />
              </div>
            </div>
            <Button
              onClick={() => updateProfileMutation.mutate(profileForm)}
              disabled={updateProfileMutation.isPending}
              className="mt-6 bg-blue-600 hover:bg-blue-700"
            >
              {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div>
            <div className="mb-6">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                    <Plus className="w-4 h-4" />
                    Add Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Project</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Title</label>
                      <Input placeholder="Project title" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Short Description</label>
                      <Input placeholder="Brief description for card view" value={projectForm.shortDescription} onChange={(e) => setProjectForm({ ...projectForm, shortDescription: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Description</label>
                      <Textarea placeholder="Detailed project description" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} rows={4} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <Select value={projectForm.category} onValueChange={(value) => setProjectForm({ ...projectForm, category: value })}>
                        <SelectTrigger className="bg-slate-700 border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {PROJECT_CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Tech Stack (comma separated)</label>
                      <Input placeholder="React, Node.js, PostgreSQL" value={projectForm.techStack} onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">GitHub URL</label>
                      <Input placeholder="https://github.com/..." value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Live Demo URL</label>
                      <Input placeholder="https://..." value={projectForm.liveUrl} onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <DialogClose asChild>
                      <Button
                        onClick={() => {
                          if (!projectForm.title || !projectForm.description) {
                            toast.error("Title and description are required");
                            return;
                          }
                          createProjectMutation.mutate({
                            ...projectForm,
                            techStack: JSON.stringify(projectForm.techStack.split(",").map((t) => t.trim()).filter(Boolean)),
                          });
                        }}
                        disabled={createProjectMutation.isPending}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {createProjectMutation.isPending ? "Creating..." : "Create Project"}
                      </Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {projects.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No projects yet. Add your first project!</p>
              ) : (
                projects.map((project: any) => {
                  const techStack = typeof project.techStack === "string" ? JSON.parse(project.techStack) : [];
                  return (
                    <Card key={project.id} className="bg-slate-800 border-slate-700 p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold">{project.title}</h3>
                            <Badge variant="secondary" className="bg-slate-700 text-xs">{project.category}</Badge>
                          </div>
                          <p className="text-sm text-slate-400 mb-2">{project.shortDescription || project.description?.substring(0, 100)}...</p>
                          <div className="flex flex-wrap gap-1">
                            {techStack.slice(0, 4).map((tech: string) => (
                              <Badge key={tech} variant="outline" className="text-xs border-slate-600">{tech}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Button variant="outline" size="sm" className="border-slate-600">
                                <Github className="w-4 h-4" />
                              </Button>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <Button variant="outline" size="sm" className="border-slate-600">
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </a>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-600 text-red-400 hover:bg-red-900/20"
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this project?")) {
                                deleteProjectMutation.mutate({ id: project.id });
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === "skills" && (
          <div>
            <div className="mb-6">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                    <Plus className="w-4 h-4" />
                    Add Skill
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700">
                  <DialogHeader>
                    <DialogTitle>Add New Skill</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Skill Name</label>
                      <Input placeholder="e.g., React, Node.js" value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} className="bg-slate-700 border-slate-600" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Category</label>
                      <Select value={skillForm.category} onValueChange={(value) => setSkillForm({ ...skillForm, category: value })}>
                        <SelectTrigger className="bg-slate-700 border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {SKILL_CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Proficiency ({skillForm.proficiency}%)</label>
                      <Input
                        type="range"
                        min="0"
                        max="100"
                        value={skillForm.proficiency}
                        onChange={(e) => setSkillForm({ ...skillForm, proficiency: parseInt(e.target.value) })}
                        className="bg-slate-700"
                      />
                    </div>
                    <DialogClose asChild>
                      <Button
                        onClick={() => {
                          if (!skillForm.name) {
                            toast.error("Skill name is required");
                            return;
                          }
                          createSkillMutation.mutate(skillForm);
                        }}
                        disabled={createSkillMutation.isPending}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        {createSkillMutation.isPending ? "Adding..." : "Add Skill"}
                      </Button>
                    </DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {SKILL_CATEGORIES.map((category) => {
              const categorySkills = skills.filter((s: any) => s.category === category);
              if (categorySkills.length === 0) return null;
              return (
                <div key={category} className="mb-6">
                  <h3 className="text-lg font-semibold mb-3 text-blue-400">{category}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {categorySkills.map((skill: any) => (
                      <Card key={skill.id} className="bg-slate-800 border-slate-700 p-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <h4 className="font-medium text-sm">{skill.name}</h4>
                            <p className="text-xs text-slate-400">{skill.proficiency}%</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-400 hover:bg-red-900/20 h-8 w-8 p-0"
                            onClick={() => deleteSkillMutation.mutate({ id: skill.id })}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}

            {skills.length === 0 && (
              <p className="text-slate-400 text-center py-8">No skills yet. Add your first skill!</p>
            )}
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === "messages" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Contact Messages</h2>
            {messages.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No messages yet.</p>
            ) : (
              <div className="space-y-4">
                {messages.map((message: any) => (
                  <Card key={message.id} className={`bg-slate-800 border-slate-700 p-4 ${!message.read ? "border-l-4 border-l-blue-500" : ""}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold">{message.name}</h3>
                        <a href={`mailto:${message.email}`} className="text-sm text-blue-400 hover:underline">{message.email}</a>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">
                          {new Date(message.createdAt).toLocaleDateString()}
                        </span>
                        {!message.read && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-slate-600"
                            onClick={() => markAsReadMutation.mutate({ id: message.id })}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-300 whitespace-pre-wrap">{message.message}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
