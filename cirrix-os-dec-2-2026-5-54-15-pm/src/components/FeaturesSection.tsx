import { Layers, Package, Palette, Zap } from 'lucide-react';
import { CIRRIX_FEATURES, type CirrixFeature } from '../data/cirrixData';

function FeatureIcon({ name }: { name: CirrixFeature['iconName'] }) {
  const iconClass = 'w-[18px] h-[18px] text-[#d9ccff]';
  switch (name) {
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="pt-14 pb-2">
      <h2 className="text-[26px] font-bold tracking-tight text-[#ece9fb]">Why Cirrix</h2>
      <p className="mt-2 mb-6 max-w-[620px] text-[#a9a3cc]">
        A small set of choices, done carefully.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CIRRIX_FEATURES.map((feature) => (
          <article
            key={feature.id}
            className="p-5.5 rounded-2xl bg-white/[0.045] border border-[rgba(175,135,255,0.22)]"
          >
            <div
              className="w-9.5 h-9.5 rounded-[10px] grid place-items-center mb-3"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(175, 135, 255, 0.15))',
              }}
            >
              <FeatureIcon name={feature.iconName} />
            </div>
            <h3 className="text-[17px] font-semibold text-[#ece9fb] mb-1.5">{feature.title}</h3>
            <p className="text-[14.5px] leading-[1.6] text-[#a9a3cc]">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
