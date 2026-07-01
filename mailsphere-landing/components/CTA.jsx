import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-28"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: .5 }}
          viewport={{ once: true }}
          className="rounded-[36px] overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-500 px-10 py-20 text-center text-white shadow-2xl"
        >

          <h2 className="text-4xl lg:text-6xl font-bold">

            Ready to Reach
            <br />

            Your Customers and Audience?

          </h2>

          <p className="mt-8 text-xl max-w-3xl mx-auto text-blue-100 leading-9">

            Start sending professional business emails, newsletters,
            announcements and product launches using your own Gmail account —
            all from one beautiful dashboard.

          </p>

          <div className="mt-12">

            <a
                href={`mailto:shankjbs571@gmail.com?subject=${encodeURIComponent(
                    "MailSphere Demo Request"
                )}&body=${encodeURIComponent(`Hi,

                I'm interested in MailSphere and would like to schedule a demo.

                Name:

                Company:

                How do you plan to use MailSphere?

                Approximate number of recipients:

                Preferred date and time:

                Thanks!
                `)}`}
                className="..."
                >


            <button className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-blue-600 hover:scale-105 transition">

              Book a Demo

              <ArrowRight size={20} />

            </button>
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}