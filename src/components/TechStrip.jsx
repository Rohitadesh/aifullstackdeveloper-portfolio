import { techs } from "@/components/portfolioData";
// If your data file is in src/data, use:
// import { techs } from "@/data/portfolioData";

export default function TechStrip() {
  const repeatedTechs = [...techs, ...techs];

  return (
    <section className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 py-4 shadow-sm">
      <div className="relative overflow-hidden">
        {/* left fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#f8fbff] to-transparent" />

        {/* right fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#f8fbff] to-transparent" />

        <div className="marquee-track flex w-max items-center gap-5">
          {repeatedTechs.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <span
                key={`${tech.name}-${index}`}
                className="flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
              >
                <Icon className="text-lg text-teal-600" />
                {tech.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}