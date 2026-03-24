import { Skeleton } from "@/components/ui/skeleton";
import { Crosshair, Star, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useGetTopPlayers } from "../hooks/useQueries";

const FALLBACK_PLAYERS = [
  { name: "ViperStrike_X", rank: 1n, score: 98420n, kills: 847n },
  { name: "ShadowReaper", rank: 2n, score: 91350n, kills: 763n },
  { name: "BlazeWolf99", rank: 3n, score: 87680n, kills: 701n },
];

const RANK_STYLES = [
  {
    label: "#1",
    textClass: "text-gold",
    borderClass: "border-[oklch(0.72_0.10_65/0.6)]",
    bgClass: "bg-[oklch(0.72_0.10_65/0.08)]",
    glowClass: "shadow-[0_0_24px_oklch(0.72_0.10_65/0.3)]",
    icon: <Trophy className="w-5 h-5" />,
    size: "scale-105",
  },
  {
    label: "#2",
    textClass: "text-silver",
    borderClass: "border-[oklch(0.72_0.01_252/0.4)]",
    bgClass: "bg-[oklch(0.72_0.01_252/0.05)]",
    glowClass: "",
    icon: <Star className="w-5 h-5" />,
    size: "",
  },
  {
    label: "#3",
    textClass: "text-bronze",
    borderClass: "border-[oklch(0.60_0.09_50/0.4)]",
    bgClass: "bg-[oklch(0.60_0.09_50/0.05)]",
    glowClass: "",
    icon: <Crosshair className="w-5 h-5" />,
    size: "",
  },
];

export default function LeaderboardSection() {
  const { data: players, isLoading } = useGetTopPlayers(3n);
  const displayPlayers = (
    players && players.length > 0 ? players : FALLBACK_PLAYERS
  ).slice(0, 3);

  return (
    <section
      id="leaderboard"
      className="py-20 md:py-28 bg-[oklch(0.11_0.009_252)]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-block bg-[oklch(0.72_0.10_65/0.1)] border border-[oklch(0.72_0.10_65/0.2)] rounded-full px-4 py-1 mb-4">
            <span className="text-gold text-xs font-bold uppercase tracking-widest">
              Top Warriors
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-foreground">
            LIVE LEADERBOARD
          </h2>
          <div className="w-16 h-1 bg-[oklch(0.72_0.10_65)] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          data-ocid="leaderboard.list"
        >
          {isLoading
            ? ["l1", "l2", "l3"].map((k) => (
                <Skeleton
                  key={k}
                  className="h-48 rounded-xl bg-muted"
                  data-ocid="leaderboard.loading_state"
                />
              ))
            : displayPlayers.map((player, i) => {
                const style = RANK_STYLES[i];
                return (
                  <motion.div
                    key={player.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className={`relative border rounded-xl p-6 flex flex-col items-center text-center gap-3 transition-all duration-300 ${style.borderClass} ${style.bgClass} ${style.glowClass} ${style.size} bg-card`}
                    data-ocid={`leaderboard.item.${i + 1}`}
                  >
                    {/* Rank badge */}
                    <div
                      className={`absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-lg ${style.textClass} ${style.bgClass} border ${style.borderClass} bg-background`}
                    >
                      {style.label}
                    </div>

                    <div
                      className={`mt-2 w-16 h-16 rounded-full flex items-center justify-center ${style.bgClass} border ${style.borderClass}`}
                    >
                      <span className={style.textClass}>{style.icon}</span>
                    </div>

                    <div>
                      <div className="font-display font-black text-xl text-foreground">
                        {player.name}
                      </div>
                      <div className="text-muted-foreground text-xs font-body uppercase tracking-widest mt-1">
                        Score
                      </div>
                      <div
                        className={`font-display font-black text-3xl ${style.textClass}`}
                      >
                        {Number(player.score).toLocaleString()}
                      </div>
                    </div>

                    <div className="w-full border-t border-card pt-3 flex justify-center gap-1 items-center">
                      <Crosshair className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-muted-foreground text-xs font-body">
                        {Number(player.kills).toLocaleString()} kills
                      </span>
                    </div>
                  </motion.div>
                );
              })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="#leaderboard"
            className="text-ember text-sm font-body font-semibold uppercase tracking-widest hover:text-[oklch(0.68_0.22_42)] transition-colors duration-200 underline underline-offset-4"
            data-ocid="leaderboard.link"
          >
            View Full Rankings →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
