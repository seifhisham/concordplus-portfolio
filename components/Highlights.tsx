import { heroStats } from "@/lib/content";
import { Counter, FadeUp } from "./motion";

export default function Highlights() {
  return (
    <section id="highlights" aria-label="Company highlights" className="px-2">
      <div className="rounded-[8px] bg-coal px-5 pb-2 pt-4 text-white md:px-8">
        <FadeUp y={6}>
          <dl className="mono grid grid-cols-2 gap-x-4 gap-y-3 text-white/65 md:grid-cols-4 md:gap-x-6">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <dt>{stat.label}</dt>
                <dd className="order-first shrink-0 text-white">
                  {"text" in stat ? stat.text : (
                    <Counter to={stat.value} from={Math.ceil(stat.value * 0.8)} suffix={stat.suffix} duration={0.65} />
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div aria-hidden="true" className="ruler mt-3 text-white" />
        </FadeUp>
      </div>
    </section>
  );
}
