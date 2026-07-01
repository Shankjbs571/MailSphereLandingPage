import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  MailCheck,
  MousePointerClick,
  Globe2,
  CalendarClock,
  BarChart3,
  ShieldCheck,
  FileCode2,
} from "lucide-react";

const cards = [
  {
    icon: FileSpreadsheet,
    title: "CSV Import",
    desc: "Import thousands of contacts in seconds.",
  },
  {
    icon: FileCode2,
    title: "HTML Templates",
    desc: "Send beautifully designed emails using reusable templates.",
  },
  {
    icon: ShieldCheck,
    title: "Gmail OAuth",
    desc: "Connect your Gmail account securely without storing passwords.",
  },
  {
    icon: MailCheck,
    title: "Open Tracking",
    desc: "Know exactly who opened your emails.",
  },
  {
    icon: MousePointerClick,
    title: "Click Tracking",
    desc: "Measure recipient engagement with every link.",
  },
  {
    icon: Globe2,
    title: "World Map",
    desc: "Visualize where your audience is engaging.",
  },
  {
    icon: CalendarClock,
    title: "Scheduling",
    desc: "Send emails at the perfect time.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    desc: "Monitor delivery, opens and clicks in one dashboard.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="features"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >

          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">

            Capabilities

          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">

            Everything You Need
            <br />
            To Send Smarter Emails

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Powerful tools for businesses and creators,
            thoughtfully designed into one simple platform.

          </p>

        </motion.div>

        {/* Grid */}

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {cards.map((card, index) => {

            const Icon = card.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * .05,
                  duration: .45,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:border-blue-300 hover:bg-white hover:shadow-xl"
              >

                {/* Illustration */}

                <div className="relative mb-8 flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">

                  <div className="absolute w-24 h-24 rounded-full bg-blue-100 opacity-60 blur-2xl"></div>

                  <Icon
                    size={42}
                    className="relative text-blue-600 group-hover:scale-110 transition-transform"
                  />

                </div>

                <h3 className="text-xl font-semibold text-slate-900">

                  {card.title}

                </h3>

                <p className="mt-3 leading-7 text-slate-600">

                  {card.desc}

                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}