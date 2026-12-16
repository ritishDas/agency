import DriftWall from "#/components/DriftWall";
import { FeatureCard } from "./FeatureCard";

const TECH_ITEMS = [
  {
    image: "/typescript.png",
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  { image: "/tanstack.png", title: "TanStack", href: "https://tanstack.com" },
  { image: "/nextjs.png", title: "Next.js", href: "https://nextjs.org" },
  {
    image: "/springBoot.png",
    title: "Spring Boot",
    href: "https://spring.io/projects/spring-boot",
  },
  { image: "/bun.png", title: "Bun", href: "https://bun.sh" },
  {
    image: "/postgres.png",
    title: "PostgreSQL",
    href: "https://www.postgresql.org",
  },
  {
    image: "/tailwind.png",
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  { image: "/jwt.png", title: "JWT Auth", href: "https://jwt.io" },
  { image: "/java.png", title: "Java", href: "https://www.java.com" },
  {
    image: "/javascript.png",
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
];

const STACK_TAGS = [
  "TypeScript",
  "TanStack",
  "Next.js",
  "Spring Boot",
  "Bun",
  "PostgreSQL",
  "Tailwind CSS",
  "JWT",
];

export default function TechStack() {
  return (
    <FeatureCard
      index="01"
      label="ARCHITECTURE"
      title="Modern Tech Stack"
      description="Highly secure and fast websites engineered with an end-to-end typed, battle-tested modern stack."
      className="lg:col-span-7"
    >
      <div className="flex flex-col gap-4">
        <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden border border-border/70 bg-secondary/40">
          <DriftWall
            className="tech-drift-wall"
            items={TECH_ITEMS}
            columns={3}
            tileWidth={168}
            tileHeight={108}
            gap={16}
            tilt={16}
            turn={-14}
            perspective={1200}
            depth={120}
            speed={38}
            direction="up"
            variance={0.45}
            parallax={0.6}
            lift={64}
            fade={0.6}
            dim={0.78}
            overlayColor="var(--sand)"
            radius={12}
            roll={0}
            pauseOnHover={false}
            grayscale={false}
          />
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {STACK_TAGS.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-1 text-xs font-mono tracking-wide border border-border bg-secondary/60 text-foreground/90"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </FeatureCard>
  );
}
