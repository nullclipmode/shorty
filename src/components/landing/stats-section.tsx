const stats = [
  { value: "50M+", label: "clicks tracked" },
  { value: "10K+", label: "happy users" },
  { value: "99.9%", label: "uptime" },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex flex-col items-center">
            <span className="text-6xl md:text-7xl font-bold text-gradient">
              1 million+
            </span>
            <span className="text-xl text-text-secondary mt-2">
              links shortened
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-text-primary">
                {stat.value}
              </div>
              <div className="text-text-secondary mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
