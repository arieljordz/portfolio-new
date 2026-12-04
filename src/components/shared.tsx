import {
  Cloud,
  Code2,
  Database,
  Facebook,
  Github,
  Instagram,
  LayoutTemplate,
  Linkedin,
  Server,
  ShieldCheck,
  Sparkles,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { socials } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const iconMap: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export const SectionHeading = ({ index, eyebrow, title, description, className }: SectionHeadingProps) => (
  <div className={cn("reveal mb-12 max-w-2xl md:mb-16", className)}>
    <p className="eyebrow mb-3">
      <span className="text-muted-foreground">{index} /</span> {eyebrow}
    </p>
    <h2 className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">{title}</h2>
    {description && <p className="mt-4 text-base text-muted-foreground md:text-lg">{description}</p>}
  </div>
);

export const SocialLinks = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-wrap gap-2", className)}>
    {socials.map(({ label, href, icon }) => {
      const Icon = iconMap[icon];
      return (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="icon-btn"
        >
          <Icon className="h-[18px] w-[18px]" />
        </a>
      );
    })}
  </div>
);
