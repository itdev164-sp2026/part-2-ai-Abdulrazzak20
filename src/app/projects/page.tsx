import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const statusStyles: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  completed: "bg-sky-100 text-sky-700",
  archived: "bg-slate-100 text-slate-700",
};

const getStatusClass = (status: string) => {
  return statusStyles[status.toLowerCase()] ?? statusStyles.archived;
};

type Project = {
  id: number;
  title: string;
  description: string;
  status: string;
};

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("projects").select("*");
  const projects = (data as Project[]) ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Projects
          </p>
          <h1 className="text-3xl font-bold tracking-tight">Project portfolio</h1>
          <p className="max-w-3xl text-muted-foreground sm:text-base">
            A consolidated view of all Supabase-backed projects, each with a current
            status and summary to help you scan progress at a glance.
          </p>
        </div>

        <Button asChild variant="secondary" size="sm">
          <Link href="/projects/new">New Project</Link>
        </Button>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Unable to load projects: {error.message}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          No projects were found in the Supabase &quot;projects&quot; table.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="shadow-sm ring-1 ring-border/70">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{project.description ?? "No description available."}</CardDescription>
              </CardContent>
              <CardFooter>
                <span
                  className={cn(
                    "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                    getStatusClass(project.status ?? "archived")
                  )}
                >
                  {project.status ?? "archived"}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
