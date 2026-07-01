import { motion } from "framer-motion";
import {
  LayoutDashboard,
  // PenSquare,
  // BarChart3,
  // Globe2,
} from "lucide-react";

// Replace these later with your real screenshots
import dashboard from "../src/assets/screenshots/dashboard.png";
// import composer from "../src/assets/screenshots/composer.png";
// import analytics from "../src/assets/screenshots/analytics.png";
// import map from "../src/assets/screenshots/map.png";

const sections = [
  {
    icon: LayoutDashboard,
    title: "Everything in One Dashboard",
    description:
      "Manage emails, monitor delivery statistics, track recipient engagement and access all your business communications from one clean dashboard.",
    image: dashboard,
    reverse: false,
  },
//   {
//     icon: PenSquare,
//     title: "Compose Emails in Minutes",
//     description:
//       "Write newsletters, business announcements, customer updates and product launches with an intuitive email editor designed for everyday business communication.",
//     image: null,
//     reverse: true,
//   },
//   {
//     icon: BarChart3,
//     title: "Track Every Email",
//     description:
//       "Monitor opens, clicks and engagement with real-time analytics to understand how your audience interacts with every email you send.",
//     image: null,
//     reverse: false,
//   },
//   {
//     icon: Globe2,
//     title: "Know Where Your Audience Is",
//     description:
//       "Visualize recipient activity with interactive country-based analytics and discover where your emails perform best.",
//     image: null,
//     reverse: true,
//   },
];

export default function ProductShowcase() {
  return (
    <section
      id="screenshots"
      className="bg-slate-50 py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <span className="inline-flex rounded-full bg-blue-50 border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600">

            Product Showcase

          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">

            Designed to Make Business
            <br />
            Email Simple.

          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">

            Explore the core experience of MailSphere. From composing emails
            to tracking engagement, everything is built to save time while
            keeping your business communication organized.

          </p>

        </motion.div>

        {/* Showcase */}

        <div className="mt-24 space-y-32">

          {sections.map((section, index) => {

            const Icon = section.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .6,
                }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${
                  section.reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >

                {/* Text */}

                <div>

                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                    <Icon
                      size={30}
                      className="text-blue-600"
                    />

                  </div>

                  <h3 className="mt-8 text-3xl font-bold text-slate-900">

                    {section.title}

                  </h3>

                  <p className="mt-6 text-lg leading-8 text-slate-600">

                    {section.description}

                  </p>

                </div>

                {/* Screenshot */}

                <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">

                  {/* Browser */}

                  <div className="h-12 bg-slate-100 border-b flex items-center gap-2 px-5">

                    <div className="w-3 h-3 rounded-full bg-red-400"></div>

                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

                    <div className="w-3 h-3 rounded-full bg-green-400"></div>

                  </div>

                  <div className="h-[420px] bg-slate-50 flex items-center justify-center">

                    {section.image ? (
                      <img
                        src={section.image}
                        alt={section.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center">

                        <Icon
                          size={70}
                          className="mx-auto text-blue-600"
                        />

                        <h4 className="mt-6 text-xl font-semibold text-slate-700">

                          {section.title}

                        </h4>

                        <p className="mt-3 text-slate-500">

                          Replace this placeholder
                          <br />
                          with your application screenshot.

                        </p>

                      </div>
                    )}

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}