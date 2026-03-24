import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Shield, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useGetFeatures } from "../hooks/useQueries";

const ICONS: ReactNode[] = [
  <Shield key="shield" className="w-8 h-8 text-ember" />,
  <Zap key="zap" className="w-8 h-8 text-ember" />,
  <MapPin key="map" className="w-8 h-8 text-ember" />,
  <Users key="users" className="w-8 h-8 text-ember" />,
];

const FALLBACK_FEATURES = [
  {
    title: "100-Player Battles",
    description:
      "Drop into massive arenas with up to 100 players fighting for survival in intense, fast-paced combat.",
  },
  {
    title: "Shrinking Safe Zone",
    description:
      "Strategize your movement as the playzone shrinks, forcing confrontations and keeping every match unpredictable.",
  },
  {
    title: "Vast Open Maps",
    description:
      "Explore diverse environments — urban ruins, dense forests, and scorched deserts — each with unique tactical advantages.",
  },
  {
    title: "Squad Up",
    description:
      "Team with friends in squads of up to 4. Coordinate abilities, share resources, and dominate together.",
  },
];

export default function FeaturesSection() {
  const { data: features, isLoading } = useGetFeatures();
  const displayFeatures = (
    features && features.length > 0 ? features : FALLBACK_FEATURES
  ).slice(0, 4);

  return (
    <section id="features" className="py-20 md:py-28 bg-background">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-block bg-ember/10 border border-ember/20 rounded-full px-4 py-1 mb-4">
            <span className="text-ember text-xs font-bold uppercase tracking-widest">
              Core Gameplay
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-foreground">
            GAME FEATURES
          </h2>
          <div className="w-16 h-1 bg-ember mx-auto mt-4 rounded-full" />
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="features.list"
        >
          {isLoading
            ? ["s1", "s2", "s3", "s4"].map((k) => (
                <Skeleton
                  key={k}
                  className="h-56 rounded-xl bg-muted"
                  data-ocid="features.loading_state"
                />
              ))
            : displayFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-card border border-card rounded-xl p-6 flex flex-col gap-4 hover:border-ember/50 transition-all duration-300 group shadow-card"
                  data-ocid={`features.item.${i + 1}`}
                >
                  <div className="w-14 h-14 rounded-lg bg-ember/10 border border-ember/20 flex items-center justify-center group-hover:bg-ember/20 transition-colors duration-300">
                    {ICONS[i % ICONS.length]}
                  </div>
                  <h3 className="font-display font-black text-xl text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
