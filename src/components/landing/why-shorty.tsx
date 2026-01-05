import { Link2, Users, Globe, Zap } from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "Simple link management",
    description:
      "Create, organize, and track all your links in one dashboard. No clutter, no complexity.",
  },
  {
    icon: Users,
    title: "Built for collaboration",
    description:
      "Share links across your team. Everyone stays aligned on campaign performance.",
  },
  {
    icon: Globe,
    title: "Works everywhere",
    description:
      "Your short links work on every platform — social, email, SMS, print, anywhere.",
  },
];

export function WhyShortySection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Why teams choose Shorty
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-14 h-14 rounded-xl bg-accent-primary/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="text-accent-primary" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Full width feature */}
        <div className="bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/20 rounded-xl p-8 text-center">
          <div className="w-14 h-14 rounded-xl bg-accent-primary/20 flex items-center justify-center mx-auto mb-4">
            <Zap className="text-accent-primary" size={28} />
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-3">
            Lightning-fast redirects
          </h3>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Global edge network ensures your links load instantly, anywhere in
            the world. No lag, no lost clicks.
          </p>
        </div>
      </div>
    </section>
  );
}
