export type WatchFurther = { title: string; channel: string; url: string; note: string };

const mosh = (title: string, url: string, note: string): WatchFurther => ({
  title,
  channel: "Programming with Mosh (Mosh Hamedani)",
  url,
  note: note + " Video uses data: watch on Wi-Fi where possible, or use the written lesson first.",
});

export const WATCH_FURTHER: Record<string, WatchFurther[]> = {
  html: [mosh("HTML Tutorial for Beginners: HTML Crash Course", "https://www.youtube.com/watch?v=qz0aGYrrlhU", "Covers HTML structure and CSS basics.")],
  css: [mosh("HTML Tutorial for Beginners: HTML Crash Course", "https://www.youtube.com/watch?v=qz0aGYrrlhU", "The CSS basics section pairs with these lessons. No separate Mosh CSS course was verified, so none is invented here.")],
  javascript: [mosh("JavaScript Course for Beginners – Your First Step to Web Development", "https://www.youtube.com/watch?v=W6NZfCO5SIk", "Variables, objects, arrays and functions.")],
  "website-building": [
    mosh("The Complete Web Development Roadmap", "https://www.youtube.com/watch?v=GxmfcnU3feo", "See where website building fits in the wider path."),
    mosh("HTML Tutorial for Beginners: HTML Crash Course", "https://www.youtube.com/watch?v=qz0aGYrrlhU", "Refresh structure and styling while building."),
  ],
  "game-development": [
    mosh("JavaScript Course for Beginners – Your First Step to Web Development", "https://www.youtube.com/watch?v=W6NZfCO5SIk", "The JavaScript foundations behind the canvas games."),
    mosh("Python Full Course for Beginners", "https://www.youtube.com/watch?v=K5KVEU3aaeQ", "Python foundations for the text and word games."),
  ],
  "git-github": [mosh("Git Tutorial for Beginners: Learn Git in 1 Hour", "https://www.youtube.com/watch?v=8JJ101D3knE", "Repositories, staging, commits, history and undoing changes.")],
  "backend-apis": [mosh("Node.js Tutorial for Beginners: Learn Node in 1 Hour", "https://www.youtube.com/watch?v=TlB_eWDSMt4", "Node runtime, modules and HTTP foundations before Express.")],
  react: [
    mosh("React Tutorial for Beginners", "https://www.youtube.com/watch?v=SqcY0GlETPk", "React with TypeScript, components and state."),
    mosh("TypeScript Tutorial for Beginners", "https://www.youtube.com/watch?v=d56mG7DezGs", "Types that make React props and state safer."),
  ],
  "ai-ml": [
    mosh("The Complete Machine Learning Roadmap", "https://www.youtube.com/watch?v=7IgVGSaQPaw", "The wider path after these basics."),
    mosh("Python Full Course for Beginners", "https://www.youtube.com/watch?v=K5KVEU3aaeQ", "Python foundations for data work."),
  ],
  dbms: [mosh("SQL Course for Beginners [Full Course]", "https://www.youtube.com/watch?v=7S_tz1z_5bA", "SQL queries, joins and database design practice.")],
  typescript: [mosh("TypeScript Tutorial for Beginners", "https://www.youtube.com/watch?v=d56mG7DezGs", "Types, interfaces, generics and classes with Mosh.")],
  prog2: [mosh("Python Full Course for Beginners", "https://www.youtube.com/watch?v=K5KVEU3aaeQ", "A second explanation of Python foundations and projects.")],
};

export function watchFurtherFor(courseId: string): WatchFurther[] {
  return WATCH_FURTHER[courseId] ?? [];
}
