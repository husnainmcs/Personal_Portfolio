import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

export default function Home() {
  const { data: profile } = trpc.portfolio.profile.get.useQuery();
  const { data: projects = [] } = trpc.portfolio.projects.list.useQuery();
  const { theme } = useTheme();

  const featuredProjects = projects.filter((p: any) => p.featured).slice(0, 3);

  return (
    <div className={`min-h-screen ${
      theme === "dark"
        ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
        : "bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900"
    }`}>
      <Navbar transparent />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl ${
            theme === "dark" ? "bg-blue-500/10" : "bg-blue-500/20"
          }`}></div>
          <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl ${
            theme === "dark" ? "bg-cyan-500/10" : "bg-cyan-500/20"
          }`}></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`mb-6 inline-block px-4 py-2 rounded-full ${
            theme === "dark"
              ? "bg-blue-500/10 border border-blue-500/20"
              : "bg-blue-500/10 border border-blue-500/30"
          }`}>
            <span className="text-blue-500 text-sm font-semibold">Welcome to my portfolio</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              {profile?.name || "Ali Husnain"}
            </span>
          </h1>

          <p className={`text-xl sm:text-2xl mb-4 ${theme === "dark" ? "text-white" : "text-slate-800"}`}>
            {profile?.title || "Full-Stack Developer"}
          </p>

          <p className={`text-lg mb-8 max-w-2xl mx-auto ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
            {profile?.tagline || "Building modern web experiences with clean code"}
          </p>

          <p className={`text-base mb-12 max-w-2xl mx-auto ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
            {profile?.yearsOfExperience || 3}+ years of experience crafting scalable applications. Based in {profile?.location || "Pakistan / Remote"}.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/projects">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                View My Projects <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className={
                theme === "dark"
                  ? "border-slate-600 text-white hover:bg-slate-800"
                  : "border-slate-300 text-slate-800 hover:bg-slate-100"
              }>
                Get In Touch
              </Button>
            </Link>
          </div>

          {/* Social Links */}
          <div className={`flex justify-center gap-6 pt-8 border-t ${theme === "dark" ? "border-slate-700" : "border-slate-200"}`}>
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`transition ${theme === "dark" ? "text-slate-400 hover:text-blue-400" : "text-slate-500 hover:text-blue-600"}`}>
                <Github className="w-6 h-6" />
              </a>
            )}
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`transition ${theme === "dark" ? "text-slate-400 hover:text-blue-400" : "text-slate-500 hover:text-blue-600"}`}>
                <Linkedin className="w-6 h-6" />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className={`transition ${theme === "dark" ? "text-slate-400 hover:text-blue-400" : "text-slate-500 hover:text-blue-600"}`}>
                <Mail className="w-6 h-6" />
              </a>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-blue-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={`py-20 ${theme === "dark" ? "bg-slate-800/50" : "bg-slate-100/50"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-2">50+</div>
              <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-500 mb-2">30+</div>
              <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-2">{profile?.yearsOfExperience || 3}+</div>
              <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>

          {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {featuredProjects.map((project: any) => {
                const techStack = typeof project.techStack === "string" ? JSON.parse(project.techStack) : [];
                return (
                  <div
                    key={project.id}
                    className={`rounded-lg p-6 border transition hover:border-blue-500 ${
                      theme === "dark"
                        ? "bg-slate-800 border-slate-700"
                        : "bg-white border-slate-200 shadow-sm"
                    }`}
                  >
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className={`mb-4 line-clamp-2 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                      {project.shortDescription || project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {techStack.slice(0, 3).map((tech: string) => (
                        <span
                          key={tech}
                          className={`text-xs px-2 py-1 rounded ${
                            theme === "dark" ? "bg-slate-700 text-slate-300" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          <div className="text-center">
            <Link href="/projects">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                View All Projects <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
