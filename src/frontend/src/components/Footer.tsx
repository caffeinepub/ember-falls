import { Flame } from "lucide-react";
import {
  SiDiscord,
  SiFacebook,
  SiInstagram,
  SiX,
  SiYoutube,
} from "react-icons/si";

const GAME_LINKS = [
  "Download",
  "Characters",
  "Maps",
  "Leaderboard",
  "Patch Notes",
];
const COMMUNITY_LINKS = [
  "Discord Server",
  "Reddit",
  "Content Creators",
  "Tournaments",
  "Esports",
];
const LEGAL_LINKS = [
  "Terms of Service",
  "Privacy Policy",
  "Cookie Policy",
  "Support",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-[oklch(0.09_0.006_250)] border-t border-card">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand block */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-ember flex items-center justify-center glow-ember">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none">
                <div className="font-display font-black text-xl text-foreground tracking-widest">
                  EMBER FALLS
                </div>
                <div className="text-[9px] text-muted-foreground tracking-[0.2em] uppercase">
                  Battle Royale
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm font-body leading-relaxed max-w-xs mb-6">
              The ultimate survival experience. 100 players. One winner. Are you
              ready to claim the ember?
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                {
                  icon: <SiDiscord className="w-4 h-4" />,
                  href: "https://discord.com",
                  label: "Discord",
                },
                {
                  icon: <SiX className="w-4 h-4" />,
                  href: "https://x.com",
                  label: "X (Twitter)",
                },
                {
                  icon: <SiYoutube className="w-4 h-4" />,
                  href: "https://youtube.com",
                  label: "YouTube",
                },
                {
                  icon: <SiFacebook className="w-4 h-4" />,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                {
                  icon: <SiInstagram className="w-4 h-4" />,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-secondary border border-card flex items-center justify-center text-muted-foreground hover:text-ember hover:border-ember/50 transition-all duration-200"
                  data-ocid="footer.link"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="font-display font-black text-sm text-foreground uppercase tracking-widest mb-4">
              Game
            </h4>
            <ul className="flex flex-col gap-2">
              {GAME_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#home"
                    className="text-muted-foreground text-sm font-body hover:text-ember transition-colors duration-200"
                    data-ocid="footer.link"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-black text-sm text-foreground uppercase tracking-widest mb-4">
              Community
            </h4>
            <ul className="flex flex-col gap-2">
              {COMMUNITY_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#register"
                    className="text-muted-foreground text-sm font-body hover:text-ember transition-colors duration-200"
                    data-ocid="footer.link"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-black text-sm text-foreground uppercase tracking-widest mb-4">
              Legal
            </h4>
            <ul className="flex flex-col gap-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#home"
                    className="text-muted-foreground text-sm font-body hover:text-ember transition-colors duration-200"
                    data-ocid="footer.link"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-card pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs font-body">
            © {year} Ember Falls. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs font-body">
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ember hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
