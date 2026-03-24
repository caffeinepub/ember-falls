import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import { motion } from "motion/react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { useGetTotalRegistrations } from "../hooks/useQueries";

export default function HeroSection() {
  const { data: totalRegs } = useGetTotalRegistrations();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-bg.dim_1920x1080.jpg')`,
        }}
      />
      {/* Gradient overlay — strong on left for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.09_0.006_250/0.95)] via-[oklch(0.09_0.006_250/0.7)] to-[oklch(0.09_0.006_250/0.2)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.09_0.006_250/0.8)] via-transparent to-[oklch(0.09_0.006_250/0.3)]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-[600px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 bg-ember/20 border border-ember/40 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-ember animate-pulse-glow" />
              <span className="text-ember text-xs font-bold uppercase tracking-widest">
                Season 1 — Now Live
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="font-display font-black text-6xl sm:text-7xl md:text-8xl text-foreground leading-none mb-4"
          >
            SURVIVE.
            <br />
            <span className="text-ember">DOMINATE.</span>
            <br />
            CONQUER.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-muted-foreground text-lg font-body max-w-[480px] mb-8 leading-relaxed"
          >
            100 players drop into a shrinking battlefield. Only one squad walks
            out. Experience the most intense free-to-play battle royale — built
            for every device.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <Button
              className="bg-ember hover:bg-[oklch(0.68_0.22_42)] text-white font-display font-black text-sm tracking-wider uppercase rounded-md glow-ember px-6 py-5 flex items-center gap-2"
              data-ocid="hero.primary_button"
            >
              <SiGoogleplay className="w-4 h-4" />
              Google Play
            </Button>
            <Button
              variant="outline"
              className="border-border bg-secondary/80 hover:bg-secondary text-foreground font-display font-black text-sm tracking-wider uppercase rounded-md px-6 py-5 flex items-center gap-2"
              data-ocid="hero.secondary_button"
            >
              <SiAppstore className="w-4 h-4" />
              App Store
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {totalRegs !== undefined && (
              <div
                className="inline-flex items-center gap-3 bg-card/80 border border-card rounded-xl px-5 py-3 backdrop-blur-sm"
                data-ocid="hero.success_state"
              >
                <Users className="w-5 h-5 text-ember" />
                <div>
                  <span className="font-display font-black text-2xl text-foreground">
                    {Number(totalRegs).toLocaleString()}
                  </span>
                  <span className="text-muted-foreground text-sm font-body ml-2">
                    players pre-registered
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
