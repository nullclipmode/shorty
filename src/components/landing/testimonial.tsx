import { Quote } from "lucide-react";

export function TestimonialSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-bg-secondary border border-border rounded-2xl p-8 md:p-12 text-center relative">
            <Quote
              className="absolute top-6 left-6 text-accent-primary/20"
              size={48}
            />
            <blockquote className="text-xl md:text-2xl text-text-primary leading-relaxed mb-8 relative z-10">
              &ldquo;Shorty replaced three tools for us. We track all our campaign links
              in one place, and the analytics actually make sense. Best decision
              we made this year.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-primary/20 flex items-center justify-center">
                <span className="text-accent-primary font-semibold">SC</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-text-primary">Sarah Chen</div>
                <div className="text-sm text-text-secondary">
                  Head of Marketing, TechCorp
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
