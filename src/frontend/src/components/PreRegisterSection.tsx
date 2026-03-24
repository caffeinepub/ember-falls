import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useGetTotalRegistrations, usePreRegister } from "../hooks/useQueries";

export default function PreRegisterSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { mutate: preRegister, isPending } = usePreRegister();
  const { data: totalRegs } = useGetTotalRegistrations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    preRegister(
      { name: name.trim(), email: email.trim() },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("You're on the list! Get ready to drop in.");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  return (
    <section
      id="register"
      className="py-20 md:py-28 bg-[oklch(0.11_0.009_252)] relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-ember/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[600px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-block bg-ember/10 border border-ember/20 rounded-full px-4 py-1 mb-4">
            <span className="text-ember text-xs font-bold uppercase tracking-widest">
              Early Access
            </span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-5xl text-foreground">
            PRE-REGISTER NOW
          </h2>
          <p className="text-muted-foreground font-body mt-3 text-base">
            Be among the first to drop in. Early registrants get exclusive
            in-game rewards.
          </p>
          <div className="w-16 h-1 bg-ember mx-auto mt-4 rounded-full" />
        </motion.div>

        {totalRegs !== undefined && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-8"
            data-ocid="register.success_state"
          >
            <Users className="w-4 h-4 text-ember" />
            <span className="text-foreground font-display font-black text-2xl">
              {Number(totalRegs).toLocaleString()}
            </span>
            <span className="text-muted-foreground text-sm font-body">
              players already registered
            </span>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-card border border-card rounded-2xl p-8 shadow-card"
          data-ocid="register.panel"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 py-6 text-center"
              data-ocid="register.success_state"
            >
              <CheckCircle2 className="w-16 h-16 text-ember" />
              <h3 className="font-display font-black text-2xl text-foreground">
                YOU'RE ON THE LIST!
              </h3>
              <p className="text-muted-foreground font-body text-sm max-w-xs">
                Welcome to Ember Falls, {name}. We'll notify you at {email} when
                the game launches.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="reg-name"
                  className="text-sm font-body font-semibold text-foreground uppercase tracking-widest"
                >
                  Your Name
                </Label>
                <Input
                  id="reg-name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground rounded-lg h-12 text-base"
                  required
                  data-ocid="register.input"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="reg-email"
                  className="text-sm font-body font-semibold text-foreground uppercase tracking-widest"
                >
                  Email Address
                </Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground rounded-lg h-12 text-base"
                  required
                  data-ocid="register.input"
                />
              </div>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-ember hover:bg-[oklch(0.68_0.22_42)] text-white font-display font-black text-base tracking-widest uppercase rounded-lg h-12 glow-ember transition-all duration-200 mt-1"
                data-ocid="register.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                    Registering...
                  </>
                ) : (
                  "PRE-REGISTER NOW"
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
