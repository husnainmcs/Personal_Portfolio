import { useState } from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/contexts/ThemeContext";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { data: profile } = trpc.portfolio.profile.get.useQuery();
  const submitMutation = trpc.portfolio.contact.submit.useMutation();
  const { theme } = useTheme();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    try {
      await submitMutation.mutateAsync(formData);
      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const contactCards = [
    { icon: Mail, title: "Email", value: profile?.email, href: `mailto:${profile?.email}`, label: profile?.email },
    { icon: Github, title: "GitHub", value: profile?.github, href: profile?.github, label: "Visit Profile" },
    { icon: Linkedin, title: "LinkedIn", value: profile?.linkedin, href: profile?.linkedin, label: "Connect" },
  ].filter(c => c.value);

  return (
    <div className={`min-h-screen ${
      theme === "dark"
        ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
        : "bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900"
    }`}>
      <Navbar />

      {/* Content */}
      <div className="pt-24 pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-4 text-center">Let's Connect</h2>
          <p className={`text-center mb-12 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Have a question or want to work together? Feel free to reach out!
          </p>

          {contactCards.length > 0 && (
            <div className={`grid grid-cols-1 ${contactCards.length > 1 ? "md:grid-cols-3" : ""} gap-6 mb-12`}>
              {contactCards.map((card) => (
                <div key={card.title} className={`rounded-lg p-6 border text-center ${
                  theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200 shadow-sm"
                }`}>
                  <card.icon className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                  <h3 className="font-bold mb-2">{card.title}</h3>
                  <a
                    href={card.href}
                    target={card.title !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`transition ${theme === "dark" ? "text-slate-400 hover:text-blue-400" : "text-slate-500 hover:text-blue-600"}`}
                  >
                    {card.label}
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Contact Form */}
          <div className={`rounded-lg p-8 border ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={theme === "dark"
                    ? "bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                    : "bg-white border-slate-300 placeholder-slate-400"
                  }
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={theme === "dark"
                    ? "bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                    : "bg-white border-slate-300 placeholder-slate-400"
                  }
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  placeholder="Your message here..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`resize-none ${theme === "dark"
                    ? "bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                    : "bg-white border-slate-300 placeholder-slate-400"
                  }`}
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3"
              >
                {submitMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
