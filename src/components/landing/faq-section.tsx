"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Is Shorty really free?",
    answer:
      "Yes! Create up to 10 links completely free, forever. No credit card required. Upgrade to Pro for unlimited links and advanced features.",
  },
  {
    question: "How fast are the redirects?",
    answer:
      "Instant. We use a global edge network so your links load in milliseconds, anywhere in the world.",
  },
  {
    question: "Can I use my own domain?",
    answer:
      "Custom domains are on our roadmap. For now, all links use shorty.vercel.app.",
  },
  {
    question: "What happens to my links if I cancel Pro?",
    answer:
      "Your links stay active forever. You just can't create new ones past the free limit.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level encryption, never sell your data, and are fully GDPR compliant.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
          Frequently asked questions
        </h2>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-bg-secondary border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="font-medium text-text-primary">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={cn(
                    "text-text-tertiary transition-transform duration-200",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-200",
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-4 text-text-secondary">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
