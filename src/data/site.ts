// Deliberate placeholders. Replace with the owner's approved details.
export const site = {
    name: "Your Name", shortName: "Your Name", initials: "YN",
    role: "Developer & maker", location: "Somewhere on Earth",
    email: "", github: "", linkedin: "", twitter: "",
    about: [
        "I like making things for the internet. Thoughtful interfaces, useful little tools, and the occasional experiment just for the fun of it.",
        "My sweet spot is where design meets code. I care about how things look, how they feel, and all the tiny details in between.",
        "Currently learning, building, and finding my own way. This is a small collection of what that could look like.",
    ],
};
export type Project = {
    id: string;
    name: string;
    subtitle: string;
    description: string;
    category: "Web apps" | "Components";
    tags: string[];
    details: string[];
};
export const projects: Project[] = [
    { id: "focus", name: "Focus", subtitle: "A little space to do your best work.", description: "A calmer take on productivity. A focused workspace for your tasks, your time, and the things that matter today.", category: "Web apps", tags: ["React", "TypeScript", "Tailwind CSS"], details: ["An illustrative productivity app concept with a focus timer, daily tasks, and a distraction-free workspace.", "This is an original interface study. Replace it with your own project, screenshots, and verified links."] },
    { id: "fragment", name: "Fragment", subtitle: "Small components. A little personality.", description: "An exploration of playful interfaces. Tactile buttons, expressive cards, and small interactions that make a product feel alive.", category: "Components", tags: ["Next.js", "CSS", "Motion"], details: ["An illustrative component library concept exploring tactile surfaces, purposeful motion, and expressive typography.", "This preview is a design study, not a published package. Add your real library and repository here."] },
    { id: "atlas", name: "Atlas", subtitle: "For the ideas you want to come back to.", description: "A quiet home for notes, bookmarks, and passing thoughts. Built around a simple idea: less organizing, more connecting.", category: "Web apps", tags: ["React", "Node.js", "PostgreSQL"], details: ["An illustrative knowledge workspace concept for collecting notes and connecting related ideas.", "This is sample portfolio content. The interface is an original concept preview, not a claim about a deployed product."] },
];
export const stack = [
    { name: "JavaScript", mark: "JS", category: "Frontend", color: "#e6cb57", note: "The language of the web." },
    { name: "TypeScript", mark: "TS", category: "Frontend", color: "#6ca8e9", note: "A little structure goes a long way." },
    { name: "React", mark: "⚛", category: "Frontend", color: "#8fd9ef", note: "Interfaces, one component at a time." },
    { name: "Next.js", mark: "N", category: "Frontend", color: "#b5b5b5", note: "From an idea to a page." },
    { name: "Tailwind CSS", mark: "≈", category: "Frontend", color: "#71cadb", note: "Making the details feel right." },
    { name: "Node.js", mark: "⬡", category: "Backend", color: "#8db57c", note: "A home for the server side." },
    { name: "PostgreSQL", mark: "Pg", category: "Backend", color: "#91a8c2", note: "A place for everything." },
    { name: "Figma", mark: "F", category: "Design", color: "#cc9dbb", note: "Where the first ideas take shape." },
    { name: "Git", mark: "git", category: "Tools", color: "#d38e71", note: "Every meaningful change has a story." },
    { name: "VS Code", mark: "⌘", category: "Tools", color: "#7cadce", note: "The everyday workbench." },
];
