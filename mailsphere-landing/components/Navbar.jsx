import { Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">

              <Mail className="text-white" size={22} />

            </div>

            <div>

              <h1 className="font-bold text-xl text-slate-900">
                MailSphere
              </h1>

              <p className="text-sm text-slate-500">
                Self Hosted Gmail-Powered Business Email Platform
              </p>

            </div>

          </div>

          {/* Navigation */}

          <nav className="hidden md:flex items-center gap-10 text-[15px]">

            <a
              href="#features"
              className="text-slate-600 hover:text-blue-600 transition"
            >
              Features
            </a>

            <a
              href="#screenshots"
              className="text-slate-600 hover:text-blue-600 transition"
            >
              Screenshots
            </a>

            <a
              href="#about"
              className="text-slate-600 hover:text-blue-600 transition"
            >
              About
            </a>

            <a
              href="#contact"
              className="text-slate-600 hover:text-blue-600 transition"
            >
              Contact
            </a>

          </nav>

          {/* Button */}

          {/* <a
            href="#contact"
            className="hidden md:flex items-center rounded-xl bg-blue-600 px-5 py-3 text-white font-medium shadow hover:bg-blue-700 transition"
          >
            Request Demo
          </a> */}

        </div>

      </div>
    </header>
  );
}