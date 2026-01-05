import { Button } from "@/components/ui";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-accent-primary/20 via-bg-secondary to-accent-secondary/20 border border-accent-primary/30 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Ready to shorten smarter?
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              Join 10,000+ marketers who trust Shorty with their links.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg">
                  Get started free
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="ghost" size="lg">
                  View pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
