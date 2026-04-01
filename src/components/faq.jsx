import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "Who is Chayan AI Labs built for?",
      answer:
        "Chayan AI Labs is designed for startups, small businesses, and growth-focused teams that need clearer visibility into performance, market trends, and smarter decision-making.",
    },
    {
      question: "Do I need a technical or data team to use the platform?",
      answer:
        "No. The platform is built to simplify analytics and business intelligence so even non-technical teams can use it effectively without complexity.",
    },
    {
      question: "What kind of data can I connect?",
      answer:
        "You can connect spreadsheets, internal reports, databases, and various business tools to centralize your data and unlock actionable insights.",
    },
    {
      question: "How quickly can I get started?",
      answer:
        "You can get started in minutes by connecting your data sources and exploring dashboards, insights, and analytics workflows immediately.",
    },
    {
      question: "Can I use it for customer, sales, and market analytics?",
      answer:
        "Yes. Chayan AI Labs helps you analyze customer behavior, sales performance, operational metrics, and broader market intelligence in one place.",
    },
    {
      question: "Do you offer onboarding or support?",
      answer:
        "Yes. We provide onboarding support and guidance to help your team get started quickly and make the most out of the platform.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="relative py-24 bg-gradient-to-b from-white via-[#fafafa] to-[#f5f5f7] overflow-hidden scroll-mt-24 select-none"
    >
      {/* subtle premium glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#B1123A]/8 blur-[95px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#FF2A5A]/6 blur-[105px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 border-b border-slate-200/80 pb-8 text-center"
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
            FAQ
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]">
              Questions
            </span>
          </h2>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Get quick answers about setup, analytics, integrations, and how
            Chayan AI Labs helps teams move faster with clarity and confidence.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="divide-y divide-slate-200/80"
        >
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="group"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center gap-6 py-6 sm:py-7 text-left transition-all duration-300"
                >
                  <span
                    className={`text-base sm:text-lg font-medium leading-snug transition-colors duration-300 ${
                      isOpen
                        ? "text-[#B1123A]"
                        : "text-slate-900 group-hover:text-[#B1123A]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  {/* Icon */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`ml-auto shrink-0 flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-[#B1123A]/20 bg-[#B1123A]/5 text-[#B1123A]"
                        : "border-slate-200 text-slate-500 group-hover:border-[#B1123A]/20 group-hover:text-[#B1123A] group-hover:bg-[#B1123A]/5"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M12 5v14" className={isOpen ? "hidden" : "block"} />
                      <path d="M5 12h14" />
                    </svg>
                  </motion.div>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -6, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -4, opacity: 0 }}
                        transition={{ duration: 0.25, delay: 0.05 }}
                        className="pb-7 pr-14"
                      >
                        <div className="pl-0 sm:pl-1 border-l-2 border-[#B1123A]/10">
                          <p className="pl-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;