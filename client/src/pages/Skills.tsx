import { trpc } from "@/lib/trpc";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

export default function Skills() {
  const { data: skills = [] } = trpc.portfolio.skills.list.useQuery();
  const { theme } = useTheme();

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const skillsByCategory = categories.reduce(
    (acc, cat) => {
      acc[cat] = skills.filter((s) => s.category === cat).sort((a, b) => (b.proficiency || 0) - (a.proficiency || 0));
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  const categoryColors: Record<string, string> = {
    Frontend: "from-blue-500 to-cyan-500",
    Backend: "from-purple-500 to-pink-500",
    Databases: "from-green-500 to-emerald-500",
    DevOps: "from-orange-500 to-red-500",
    AI: "from-yellow-500 to-orange-500",
  };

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
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {categories.map((category) => {
              const categorySkills = skillsByCategory[category] || [];
              const gradientClass = categoryColors[category] || "from-blue-500 to-cyan-500";

              return (
                <div key={category} className={`rounded-lg p-8 border transition hover:border-blue-500 ${
                  theme === "dark"
                    ? "bg-slate-800 border-slate-700"
                    : "bg-white border-slate-200 shadow-sm"
                }`}>
                  <div className={`inline-block px-4 py-2 bg-gradient-to-r ${gradientClass} rounded-lg mb-6`}>
                    <h3 className="font-bold text-white">{category}</h3>
                  </div>

                  <div className="space-y-6">
                    {categorySkills.map((skill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill.name}</span>
                          <span className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                            {skill.proficiency || 80}%
                          </span>
                        </div>
                        <Progress
                          value={skill.proficiency || 80}
                          className={`h-2 ${theme === "dark" ? "bg-slate-700" : "bg-slate-200"}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {categories.length === 0 && (
            <div className="text-center py-12">
              <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>
                No skills added yet.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
