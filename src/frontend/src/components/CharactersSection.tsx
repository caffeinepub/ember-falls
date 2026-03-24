import { Skeleton } from "@/components/ui/skeleton";
import { Zap } from "lucide-react";
import { motion } from "motion/react";
import { useGetCharacters } from "../hooks/useQueries";

const FALLBACK_CHARACTERS = [
  {
    name: "VIVIAN",
    role: "Combat Medic",
    ability: "Battlefield Revival",
    bio: "A decorated field surgeon turned soldier, Vivian's quick-deploy medi-gel can revive fallen allies in the heat of battle.",
  },
  {
    name: "KAI",
    role: "Heavy Assault",
    ability: "Iron Fortress",
    bio: "Cybernetically enhanced through years of frontline warfare, Kai can deploy an energy shield capable of absorbing devastating strikes.",
  },
  {
    name: "LUNA",
    role: "Stealth Assassin",
    ability: "Shadow Walk",
    bio: "Master of concealment, Luna can cloak herself in darkness for short bursts — lethal in close-quarters engagements.",
  },
];

export default function CharactersSection() {
  const { data: characters, isLoading } = useGetCharacters();
  const displayChars = (
    characters && characters.length > 0 ? characters : FALLBACK_CHARACTERS
  ).slice(0, 3);

  return (
    <section id="characters" className="py-20 md:py-28 bg-background">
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
              Choose Your Fighter
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-foreground">
            CHARACTERS
          </h2>
          <div className="w-16 h-1 bg-ember mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Characters image backdrop */}
        <div className="relative rounded-2xl overflow-hidden mb-10">
          <img
            src="/assets/generated/characters.dim_1200x500.jpg"
            alt="Ember Falls Characters"
            className="w-full object-cover object-center"
            style={{ maxHeight: "500px" }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

          <div className="absolute inset-0 flex items-end">
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 p-4 md:p-8">
              {isLoading
                ? ["c1", "c2", "c3"].map((k) => (
                    <Skeleton
                      key={k}
                      className="h-48 rounded-xl bg-muted"
                      data-ocid="characters.loading_state"
                    />
                  ))
                : displayChars.map((char, i) => (
                    <motion.div
                      key={char.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.12 }}
                      className="bg-card/90 backdrop-blur-md border border-card rounded-xl p-5 hover:border-ember/50 transition-all duration-300 group"
                      data-ocid={`characters.item.${i + 1}`}
                    >
                      <div className="font-display font-black text-2xl text-foreground mb-1">
                        {char.name}
                      </div>
                      <div className="text-ember text-xs font-bold uppercase tracking-widest mb-3">
                        {char.role}
                      </div>
                      <p className="text-muted-foreground text-sm font-body leading-relaxed mb-3">
                        {char.bio}
                      </p>
                      <div className="flex items-center gap-2 bg-ember/10 border border-ember/20 rounded-lg px-3 py-2">
                        <Zap className="w-4 h-4 text-ember flex-shrink-0" />
                        <span className="text-ember text-xs font-bold uppercase tracking-wide">
                          {char.ability}
                        </span>
                      </div>
                    </motion.div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
