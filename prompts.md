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

## Activity 3: Server-Side Data with Supabase

### Prompt 1

**What I asked:**

> Create a new page at `src/app/projects/page.tsx` that fetches data from the `projects` table in Supabase and displays each project as a card using shadcn/ui components. Each card should show the title, description, and status, with the status displayed as a colored badge: green for active, blue for completed, and gray for archived. Use the existing dashboard layout from Activity 2.

**What happened:**

> The Agent created the projects page and implemented it as an async Server Component. It fetched the data directly using `await` inside the component instead of using `useEffect` or `useState`. The projects were displayed using shadcn Card components, and each project included a color-coded status badge. I reviewed the code to confirm it followed the server-first approach correctly, and no corrections were needed.

---

### Prompt 2

**What I asked:**

> The breadcrumb in `src/app/layout.tsx` always shows "Overview" because the page name is hardcoded. Extract the breadcrumb into its own client component at `src/components/breadcrumb-nav.tsx` that uses `usePathname()` from `next/navigation` to display the correct page name. Map `/` to `Overview`, `/projects` to `Projects`, and `/settings` to `Settings`. Keep `ITDEV-164` as the first breadcrumb segment. Then update `layout.tsx` to use the new component.

**What happened:**

> The Agent created a new `breadcrumb-nav.tsx` file as a Client Component and used `usePathname()` to determine the current route. It mapped each route to the correct page name and preserved `ITDEV-164` as the first breadcrumb segment. After updating the layout to use this component, the breadcrumb changed dynamically when navigating between pages. This showed how Client Components are used when browser-based state, like the current route, is required.

---

### Reflection

> Fetching data on the server feels much simpler compared to the `useEffect` pattern used in Web Programming 1. Previously, I had to manage state, loading indicators, and asynchronous logic in the browser before data would appear. In this activity, the data is fetched directly on the server using `async/await`, and the page renders with the data already available. This makes the code cleaner, improves performance, and keeps API keys secure since they are not exposed to the client. What surprised me most was how little code was required to connect Supabase and display real data using the App Router.

## Activity 4: AI-Driven Forms & Validation

### Prompt 1

**What I asked:**

> Create a Zod validation schema in a new file `src/lib/schemas.ts` for a "Project"
> with the following fields:
>
> * title: string, minimum 3 characters, with a custom error message
> * description: string, minimum 10 characters, with a custom error message
> * status: enum with values "active", "completed", "archived"
>
> Export the schema and also export the inferred TypeScript type using `z.infer`.

**What happened:**

> The Agent created the schema correctly in `src/lib/schemas.ts`. It added the validation rules using Zod and exported both the schema and inferred TypeScript type using `z.infer`. The custom error messages worked correctly, and no corrections were needed.

---

### Prompt 2

**What I asked:**

> Using the Zod schema from `src/lib/schemas.ts`, create a project creation form using `react-hook-form` and `zodResolver`. Add inline validation errors, a Server Action with server-side Zod validation, and connect the form to the Supabase `projects` table. Also create a `/projects/new` page and add a "New Project" button to the existing projects page. Match the existing dashboard styling.

**What happened:**

> The Agent successfully created and modified multiple files in the project. It connected the form submission to the Server Action correctly and added both client-side and server-side validation using the same Zod schema. The validation messages displayed correctly, toast notifications worked, and successful submissions inserted new projects into Supabase and displayed them on the projects page.

---

### Reflection

> The Schema-First approach with Zod made form validation feel more organized compared to previous courses. Instead of writing validation logic in multiple places, the schema defines the rules once and both the client and server use the same validation rules.
>
> Zod helps prevent invalid or junk data from reaching the database because the form data is validated on the client and then validated again on the server before inserting into Supabase. In previous courses, validation was mostly handled with HTML attributes and manual `if` statements, which was harder to maintain and easier to bypass.

## Activity 5: Securing the App with Supabase Auth

### Prompt 1

**What I asked:**

> Implement Supabase Authentication in the existing dashboard project.
> Create a login page, protect routes using `middleware.ts`, add sign in
> and sign out functionality, and scope project data so authenticated
> users only see their own projects. Use the existing dashboard layout
> and match the current styling.

**What happened:**

> The Agent created and modified multiple files across the project. It
> added authentication pages, middleware protection, sign in and sign out
> functionality, and updated the project queries to scope data to the
> authenticated user. The login flow and protected routes worked correctly
> after testing.

---

### Prompt 2

**What I asked:**

> Fix the authentication flow to use `getUser()` instead of `getSession()`
> in middleware and server components. Also correct the redirect behavior
> after login so authenticated users are redirected to the dashboard.

**What happened:**

> The Agent updated the authentication flow and corrected the redirect
> behavior after login. Using `getUser()` made the authentication checks
> more reliable in middleware and protected pages. After the fix, the
> login and redirect flow worked correctly throughout the app.

---

### Reflection

> What surprised me most was how many files needed to change to fully add
> authentication. The Agent updated middleware, login pages, navigation,
> Supabase utilities, and database queries across the project. I also had
> to include important files in the Working Set so the Agent could match
> the existing structure and styling correctly.
>
> Middleware-based authentication feels cleaner than checking login status
> inside every page component because the route protection happens before
> the page loads. This avoids repeating authentication logic across the
> application and keeps protected routes more secure.
