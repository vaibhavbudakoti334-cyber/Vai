import { Wheat, ShieldCheck, Droplet, Clock } from 'lucide-react';

const PILLARS = [
  {
    icon: Wheat,
    title: 'NO ADDED MAIDA',
    subtitle: '100% whole grain',
  },
  {
    icon: ShieldCheck,
    title: 'NO PRESERVATIVES',
    subtitle: 'Nothing unnecessary',
  },
  {
    icon: Droplet,
    title: 'NO PALM OIL',
    subtitle: 'Only better fats',
  },
  {
    icon: Clock,
    title: 'SMALL BATCH',
    subtitle: 'Baked fresh daily',
  },
];

export function PillarsRibbon() {
  return (
    <section className="bg-[#EFE9DF] border-y border-[#E2D8C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-[#DED3C1] lg:divide-x divide-solid">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-4 py-6 px-3 sm:px-6 justify-start lg:justify-center"
              >
                <div className="p-2.5 rounded-full bg-[#E5DDCF] text-[#5C6B52] shrink-0">
                  <Icon className="w-4 h-4 stroke-[1.8]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase font-semibold tracking-[0.16em] text-[#2B2623]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#6F665C] font-light tracking-wide mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
