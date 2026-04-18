# Prompting Log — ITDEV-164

## Activity 1: The AI-Native Launchpad

### Prompt 1

**What I asked:**

> Look at the existing src/app/page.tsx and src/app/layout.tsx in this project.
> Replace the current homepage content with a "Developer Profile" page for me.
> It should include:
> - My name: Abdulrazzak Alhallak
> - A short bio (1-2 sentences about being a web development student)
> - A "Skills" section that displays at least 6 skills in a responsive Tailwind CSS grid (use cards with icons from lucide-react)
>
> Keep the existing Header component and layout structure intact.
> If you need to create new components, go ahead and create them in the src/components/ folder.

**What happened:**

> The Agent successfully replaced the homepage with a Developer Profile page. It kept the existing layout and Header component intact and created a Skills section with a responsive grid. The result worked correctly without errors, but the icons from lucide-react were not included initially.

---

### Prompt 2

**What I asked:**

> Update the SkillsGrid component to include icons from lucide-react.
> Each skill card should display an icon above or next to the skill name.
> Use appropriate icons (e.g., Code, FileCode, Braces, etc.).
> Keep the existing layout and styling.

**What happened:**

> The Agent updated the SkillsGrid component to include icons correctly. It added an icon property to each skill and displayed the icons above the skill names while keeping the layout and styling unchanged. The changes worked as expected and improved the design without breaking anything.

---

### Reflection

> This experience was straightforward and efficient. The AI understood most of the task immediately, and I only needed one follow-up prompt to refine the result. What stood out was how quickly it generated working code, but I still needed to review details like the missing icons. Next time, I would include all requirements more clearly in the first prompt to reduce the need for corrections.

## Activity 2: Building the Dashboard Shell

### Prompt 1

**What I asked:**

> Using the shadcn sidebar components that are now in my src/components/ui/ folder,
> create a professional, collapsible dashboard layout. It should include:
>
> 1. A sidebar (src/components/app-sidebar.tsx) with navigation links for:
>    - Overview (use the Home icon from lucide-react)
>    - Projects (use the FolderOpen icon)
>    - Settings (use the Settings icon)
>
> 2. A top navigation area with breadcrumbs showing the current page.
>
> 3. A main content area that wraps the existing page content.
>
> 4. Update src/app/layout.tsx to use the new SidebarProvider and sidebar layout.
>
> Important: Preserve the Developer Profile content from Activity 1 in
> src/app/page.tsx — it should appear in the main content area of the new layout.
> Keep the dark mode toggle working.

**What happened:**

> The Agent created a new `app-sidebar.tsx` file with the sidebar navigation and added the correct icons from lucide-react. It also updated `layout.tsx` to use `SidebarProvider` and `SidebarInset`, wrapping the existing content correctly. It modified multiple files at once and connected everything into a working dashboard layout. My Developer Profile from Activity 1 was preserved and displayed inside the main content area.

---

### Prompt 2

**What I asked:**

> The sidebar is not responsive on mobile. It should collapse into a sheet
> (slide-out panel) that opens when clicking a trigger button. The shadcn
> Sidebar component supports this with the "offcanvas" variant or by using
> SidebarTrigger. Please fix the mobile behavior while preserving the layout.

**What happened:**

> The Agent adjusted the layout to support mobile behavior. The sidebar now collapses properly on smaller screens, and the content fills the full width. The layout became responsive and works on both desktop and mobile sizes.

---

### Reflection

> The Agent did not delete or overwrite my Activity 1 code, and my Developer Profile remained intact in `page.tsx`. I learned that it is important to clearly tell the Agent which parts of the project must be preserved, especially when it is modifying multiple files at once. I also learned to review the changes carefully before accepting them and to guide the Agent with more specific prompts when something needs to be fixed, such as mobile responsiveness.