import {
  Megaphone,
  Sparkles,
  Building2,
  Handshake,
  ShoppingCart,
  Code2,
} from "lucide-react";

const teams = [
  {
    icon: Megaphone,
    title: "Marketing teams",
    description: "Track campaign performance across every channel.",
    metric: "Avg. 40% more click-through",
  },
  {
    icon: Sparkles,
    title: "Creators",
    description: "Clean links for bios, posts, and collabs.",
    metric: "Used by 50K+ creators",
  },
  {
    icon: Building2,
    title: "Agencies",
    description: "Manage client campaigns with branded links.",
    metric: "Report-ready analytics",
  },
  {
    icon: Handshake,
    title: "Sales teams",
    description: "Know when prospects click your proposals.",
    metric: "Real-time notifications",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Track product links across social and ads.",
    metric: "Full UTM support",
  },
  {
    icon: Code2,
    title: "Developers",
    description: "Programmatic link management coming soon.",
    metric: "API on roadmap",
  },
];

export function BuiltForTeamsSection() {
  return (
    <section className="py-20 bg-bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Built for teams that share links
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            From solo creators to marketing departments, Shorty scales with you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div
              key={team.title}
              className="group p-6 bg-bg-secondary border border-border rounded-xl hover:border-accent-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-accent-primary/10 flex items-center justify-center mb-4 group-hover:bg-accent-primary/20 transition-colors">
                <team.icon className="text-accent-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {team.title}
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {team.description}
              </p>
              <p className="text-xs font-medium text-accent-primary">
                {team.metric}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
