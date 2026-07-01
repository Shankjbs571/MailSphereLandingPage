import { motion } from "framer-motion";
import {
  Building2,
  Rocket,
  Briefcase,
  Users,
} from "lucide-react";

const users = [
  {
    icon: Building2,
    title: "Small Businesses",
    description:
      "Keep customers informed with announcements, invoices, reminders, offers and important business updates.",
  },
  {
    icon: Rocket,
    title: "Creators & Founders",
    description:
      "Share newsletters, launch new products, announce features and keep your audience engaged.",
  },
  {
    icon: Briefcase,
    title: "Agencies",
    description:
      "Manage client communications, marketing campaigns and outreach from one centralized dashboard.",
  },
  {
    icon: Users,
    title: "Growing Teams",
    description:
      "Coordinate company announcements, onboarding emails and internal communications effortlessly.",
  },
];

export default function BuiltFor() {
  return (
    <section className="py-28 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">

            Built For

          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">

            Whether You're Growing
            <br />

            A Business or An Audience

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            MailSphere adapts to the way you communicate, making it easy to
            reach customers, subscribers and communities using the Gmail
            account you already trust.

          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {users.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * .08,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all"
              >

                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center">

                  <Icon
                    size={30}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-semibold text-slate-900">

                  {item.title}

                </h3>

                <p className="mt-4 text-slate-600 leading-7">

                  {item.description}

                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}