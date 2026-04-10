import { Code, Palette, Braces, Library, Server, GitBranch } from "lucide-react";
import { SkillsGrid } from "@/components/skills-grid";

const skills = [
  { name: "HTML5", icon: Code },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: Braces },
  { name: "React", icon: Library },
  { name: "Node.js", icon: Server },
  { name: "Git & GitHub", icon: GitBranch },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="space-y-4 py-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            Abdulrazzak Alhallak
          </h1>
          <p className="text-lg text-muted-foreground">
            Web Development Student
          </p>
        </div>
        <p className="max-w-2xl text-muted-foreground leading-relaxed">
          I am a web development student passionate about building modern,
          responsive web applications using technologies like React, Node.js,
          and Tailwind CSS.
        </p>
      </section>

      {/* Skills Section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
          <p className="text-muted-foreground">
            Technologies and languages I work with
          </p>
        </div>
        <SkillsGrid skills={skills} />
      </section>
    </div>
  );
}
