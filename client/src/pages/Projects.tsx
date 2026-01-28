import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import { trpc } from "@/lib/trpc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

export default function Projects() {
  const { data: projects = [] } = trpc.portfolio.projects.list.useQuery();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { theme } = useTheme();

  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const filteredProjects = selectedCategory
    ? projects.filter((p) => p.category === selectedCategory)
    : projects;

  return (
    <div className={`min-h-screen ${
      theme === "dark"
        ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
        : "bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900"
    }`}>
      <Navbar />

      {/* Content */}
      <div className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-8">Featured Work</h2>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 mb-12">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                onClick={() => setSelectedCategory(null)}
                className={selectedCategory === null
                  ? "bg-blue-600 hover:bg-blue-700"
                  : theme === "dark" ? "border-slate-600" : "border-slate-300"
                }
              >
                All Projects
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat
                    ? "bg-blue-600 hover:bg-blue-700"
                    : theme === "dark" ? "border-slate-600" : "border-slate-300"
                  }
                >
                  {cat}
                </Button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => {
                const techStack = typeof project.techStack === "string" ? JSON.parse(project.techStack) : [];
                return (
                  <Card key={project.id} className={`overflow-hidden group transition hover:border-blue-500 ${
                    theme === "dark"
                      ? "bg-slate-800 border-slate-700"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}>
                    {/* Screenshot */}
                    {project.screenshotUrl && (
                      <div className={`h-48 overflow-hidden ${theme === "dark" ? "bg-slate-700" : "bg-slate-100"}`}>
                        <img
                          src={project.screenshotUrl}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className={`mb-4 line-clamp-2 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                        {project.shortDescription || project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {techStack.slice(0, 3).map((tech: string) => (
                          <Badge key={tech} variant="secondary" className={
                            theme === "dark" ? "bg-slate-700 text-slate-200" : "bg-slate-100 text-slate-700"
                          }>
                            {tech}
                          </Badge>
                        ))}
                        {techStack.length > 3 && (
                          <Badge variant="secondary" className={
                            theme === "dark" ? "bg-slate-700 text-slate-200" : "bg-slate-100 text-slate-700"
                          }>
                            +{techStack.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Links */}
                      <div className="flex gap-3">
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button variant="outline" size="sm" className={`w-full gap-2 ${
                              theme === "dark" ? "border-slate-600" : "border-slate-300"
                            }`}>
                              <Github className="w-4 h-4" />
                              GitHub
                            </Button>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
                              <ExternalLink className="w-4 h-4" />
                              Live
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>
                  No projects found in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
