import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Users,
  BarChart3,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-blue-50 via-white to-white" />

      <div className="absolute -top-52 -left-40 h-[420px] w-[420px] rounded-full bg-blue-100 blur-3xl opacity-60 -z-10" />

      <div className="absolute top-32 right-0 h-[380px] w-[380px] rounded-full bg-cyan-100 blur-3xl opacity-60 -z-10" />

      <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
          >

            {/* Badge */}

            <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

              ✨ Self Hosted • Securely Connected to Gmail • No Monthly Fees

            </div>

            {/* Heading */}

            <h1 className="mt-8 text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">

              Reach Your Customers
              <br />

              and Audience

              <span className="block text-blue-600 mt-2">

                Using Your Own Gmail.

              </span>

            </h1>

            {/* Description */}

            <p className="mt-8 text-xl leading-9 text-slate-600 max-w-xl">

              MailSphere helps businesses, creators, startups and agencies
              send customer updates, newsletters, product launches,
              announcements and personalized bulk emails — all from one
              modern dashboard.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <button className="rounded-xl bg-blue-600 px-7 py-4 text-white font-medium shadow-lg hover:bg-blue-700 transition flex items-center gap-2">

                Book a Demo

                <ArrowRight size={18} />

              </button>

              <button className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-medium hover:border-blue-600 hover:text-blue-600 transition">

                View Features

              </button>

            </div>

            {/* Trust Row */}

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">

              <TrustItem text="Gmail OAuth" />

              <TrustItem text="CSV Import" />

              <TrustItem text="Open & Click Tracking" />

              <TrustItem text="Self Hosted" />

              <TrustItem text="No Monthly Fees" />

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            className="relative"
          >

            {/* Dashboard */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

              {/* Browser */}

              <div className="flex h-12 items-center gap-2 border-b bg-slate-100 px-5">

                <div className="h-3 w-3 rounded-full bg-red-400"></div>

                <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

                <div className="h-3 w-3 rounded-full bg-green-400"></div>

              </div>

              <div className="p-8">

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-xl font-semibold">

                      MailSphere Dashboard

                    </h3>

                    <p className="mt-1 text-slate-500">

                      Overview

                    </p>

                  </div>

                  <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">

                    New Email

                  </button>

                </div>

                {/* Stats */}

                <div className="mt-8 grid grid-cols-2 gap-5">

                  <Stat
                    icon={<Mail size={20} />}
                    title="Emails Sent"
                    value="12,548"
                  />

                  <Stat
                    icon={<Users size={20} />}
                    title="Recipients"
                    value="2,430"
                  />

                  <Stat
                    icon={<BarChart3 size={20} />}
                    title="Open Rate"
                    value="84%"
                  />

                  <Stat
                    icon={<CheckCircle2 size={20} />}
                    title="Delivered"
                    value="99.4%"
                  />

                </div>

                {/* Placeholder */}

                <div className="mt-8 flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50">

                  <div className="text-center">

                    <BarChart3
                      size={60}
                      className="mx-auto text-blue-600"
                    />

                    <p className="mt-4 text-lg font-semibold text-slate-700">

                      Replace with your Dashboard Screenshot

                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Floating Card */}

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-8 bottom-10 rounded-2xl border bg-white px-6 py-4 shadow-xl"
            >

              <p className="text-sm text-slate-500">

                Open Rate

              </p>

              <h3 className="text-3xl font-bold text-blue-600">

                84%

              </h3>

            </motion.div>

            {/* Floating Card */}

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -right-8 top-10 rounded-2xl border bg-white px-6 py-4 shadow-xl"
            >

              <p className="text-sm text-slate-500">

                Emails Sent

              </p>

              <h3 className="text-3xl font-bold text-blue-600">

                12.5K

              </h3>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

function TrustItem({ text }) {
  return (
    <div className="flex items-center gap-2">

      <CheckCircle2
        size={18}
        className="text-green-500"
      />

      <span className="font-medium text-slate-700">

        {text}

      </span>

    </div>
  );
}

function Stat({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

      <div className="flex items-center gap-2 text-blue-600">

        {icon}

      </div>

      <p className="mt-3 text-sm text-slate-500">

        {title}

      </p>

      <h4 className="mt-1 text-3xl font-bold text-slate-900">

        {value}

      </h4>

    </div>
  );
}