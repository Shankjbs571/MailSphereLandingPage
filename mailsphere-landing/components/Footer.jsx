import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">

              <Mail
                size={20}
                className="text-white"
              />

            </div>

            <div>

              <h3 className="font-bold text-slate-900">

                MailSphere

              </h3>

              <p className="text-sm text-slate-500">

                Self Hosted Business Email Platform

              </p>

            </div>

          </div>

          <p className="text-sm text-slate-500 text-center">

            © {new Date().getFullYear()} MailSphere.
            Built for businesses, creators and growing teams.

          </p>

        </div>

      </div>

    </footer>
  );
}