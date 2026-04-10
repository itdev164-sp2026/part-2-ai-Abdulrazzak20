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
> This experience was straightforward and efficient. The AI understood most of the task immediately, and I only needed one follow-up prompt to refine the result. What stood out was how quickly it generated working code, but I still needed to review details like missing icons. Next time, I would include all requirements more clearly in the first prompt to reduce the need for corrections.