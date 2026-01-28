import { Download } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

export default function About() {
  const { data: profile } = trpc.portfolio.profile.get.useQuery();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${
      theme === "dark"
        ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
        : "bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900"
    }`}>
      <Navbar />

      {/* Content */}
      <div className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-5xl font-bold mb-4">{profile?.name || "Ali Husnain"}</h2>
            <p className="text-2xl text-blue-500 mb-6">{profile?.title || "Full-Stack Developer"}</p>
            <p className={`text-lg mb-8 leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              {profile?.location || "Pakistan / Remote"}
            </p>
          </div>

          {/* Professional Summary */}
          <div className={`rounded-lg p-8 border mb-12 ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <h3 className="text-2xl font-bold mb-6">Professional Summary</h3>
            <p className={`leading-relaxed mb-4 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              {profile?.summary ||
                "I am a passionate Full-Stack Developer with 3+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies. I love creating elegant solutions to complex problems and mentoring junior developers."}
            </p>
            <p className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>
              I'm committed to writing clean, maintainable code and staying updated with the latest technologies in the web development ecosystem.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { title: "Experience", content: `${profile?.yearsOfExperience || 3}+ years in Full-Stack Development` },
              { title: "Focus", content: "Building modern, scalable web applications with excellent UX" },
              { title: "Specialization", content: "React, Node.js, TypeScript, Cloud Technologies" },
              { title: "Approach", content: "Clean code, best practices, and continuous learning" },
            ].map((item) => (
              <div key={item.title} className={`rounded-lg p-6 border ${
                theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200 shadow-sm"
              }`}>
                <h4 className="text-lg font-bold mb-4 text-blue-500">{item.title}</h4>
                <p className={theme === "dark" ? "text-slate-300" : "text-slate-600"}>{item.content}</p>
              </div>
            ))}
          </div>

          {/* CV Download */}
          {profile?.cvUrl && (
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Download My CV</h3>
              <p className="text-blue-100 mb-6">Get a detailed overview of my experience, education, and skills.</p>
              <a href={profile.cvUrl} download className="inline-block">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 gap-2">
                  <Download className="w-5 h-5" />
                  Download CV
                </Button>
              </a>
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
            <p className={`mb-6 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
              Interested in collaborating? Feel free to reach out!
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                Get In Touch
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
