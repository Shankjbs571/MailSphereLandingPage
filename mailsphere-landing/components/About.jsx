import { motion } from "framer-motion";
import {
  Building2,
  Megaphone,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const cards = [
  {
    icon: Building2,
    title: "Business Communication",
    description:
      "Send customer updates, invoices, announcements, reminders and other business emails to hundreds of recipients without manually sending emails one by one.",
  },
  {
    icon: Megaphone,
    title: "Newsletters & Product Launches",
    description:
      "Keep your subscribers engaged with newsletters, product launches, feature updates and community announcements using your own Gmail account.",
  },
  {
    icon: ShieldCheck,
    title: "Your Gmail. Your Data.",
    description:
      "Unlike subscription-based email platforms, MailSphere runs on your own infrastructure, giving you complete control over your contacts, emails and analytics.",
  },
  {
    icon: BarChart3,
    title: "Measure Engagement",
    description:
      "Track email opens, link clicks, recipient engagement and campaign performance from one clean, easy-to-use dashboard.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >

          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">

            Why MailSphere?

          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">

            Built for small Businesses,
            <br />

            Creators and Growing Teams.

          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">

            Whether you're announcing a new product, sharing a newsletter,
            updating customers, sending invoices or communicating with your
            community, MailSphere helps you reach everyone from one modern
            dashboard using your own Gmail account.

          </p>

        </motion.div>

        <div className="grid gap-8 mt-20 md:grid-cols-2">

          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .5,
                  delay: index * .1,
                }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-200 bg-white p-8 hover:border-blue-300 hover:shadow-xl transition-all"
              >

                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">

                  <Icon
                    size={28}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-semibold text-slate-900">

                  {card.title}

                </h3>

                <p className="mt-4 leading-8 text-slate-600">

                  {card.description}

                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}