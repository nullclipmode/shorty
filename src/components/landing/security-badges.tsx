import { Shield, Lock, Server, Clock } from "lucide-react";

const badges = [
  { icon: Lock, label: "SSL Secured" },
  { icon: Shield, label: "GDPR Compliant" },
  { icon: Server, label: "Bank-level encryption" },
  { icon: Clock, label: "99.9% Uptime" },
];

export function SecurityBadgesSection() {
  return (
    <section className="py-16 bg-bg-secondary/30">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-lg font-semibold text-text-primary mb-8">
          Enterprise-grade security
        </h3>
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-3 px-4 py-2 bg-bg-secondary border border-border rounded-lg"
            >
              <badge.icon className="text-success" size={20} />
              <span className="text-sm text-text-secondary">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
