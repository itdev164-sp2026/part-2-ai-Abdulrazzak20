import ProjectForm from "@/components/project-form"

export default function NewProjectPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
          Projects
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Create a new project</h1>
        <p className="max-w-3xl text-muted-foreground sm:text-base">
          Use the form below to add a new Supabase-backed project to your portfolio.
        </p>
      </div>

      <ProjectForm />
    </div>
  )
}
