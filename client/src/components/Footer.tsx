import { useTheme } from "@/contexts/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={`border-t py-12 ${
      theme === "dark"
        ? "bg-slate-900 border-slate-800 text-slate-400"
        : "bg-white border-slate-200 text-slate-600"
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {year} Ali Husnain. All rights reserved.</p>
      </div>
    </footer>
  );
}
