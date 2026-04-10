import { LucideIcon } from "lucide-react";

interface Skill {
  name: string;
  icon: LucideIcon;
}

interface SkillsGridProps {
  skills: Skill[];
}

export function SkillsGrid({ skills }: SkillsGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => {
        const Icon = skill.icon;
        return (
          <div
            key={skill.name}
            className="rounded-lg border border-border bg-card p-4 text-center transition-colors hover:border-primary/40 hover:bg-accent"
          >
            <div className="mb-3 flex justify-center">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <span className="font-medium">{skill.name}</span>
          </div>
        );
      })}
    </div>
  );
}
