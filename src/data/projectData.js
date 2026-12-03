import mediaFolders from 'virtual:project-media'

/*
  HOW TO ADD A PROJECT
  --------------------
  1. Add an object to `projects` below.
  2. Pick a `mediaFolder` name and create public/media/<mediaFolder>/.
     (No media yet? Skip the folder; the card shows "no media yet".)

  HOW TO ADD IMAGES / VIDEOS LATER
  --------------------------------
  Drop the file into public/media/<mediaFolder>/. No code changes needed.
  Files show in name order, so prefix them: 01-home.png, 02-menu.png, 03-demo.mp4
  Supported: png, jpg, jpeg, webp, gif, avif, mp4, webm, mov

  FIELDS
  ------
  section:  "client"  → "Websites & Dashboards"
            "other"   → "More Things I've Built"
  status:   "in-progress" | "coming-soon" | "done" (badge only shows if not "done")
  link:     optional GitHub / live site link
  hideView: true hides the View button on the card
*/

const projects = [
    // ---------- Websites & Dashboards ----------
    {
        id: "acm-website",
        section: "client",
        status: "in-progress",
        title: "ACM @ USI Website",
        tech: "React • Figma • Git",
        description: "As ACM chapter president, I'm leading a student dev team building our chapter's website to showcase student projects, club work, and faculty research. I designed the UI in Figma, coordinate tasks through Discord, and teach members Git workflows and React as we build.",
        mediaFolder: "ACM",
    },
    {
        id: "rockin-chicken",
        section: "client",
        status: "in-progress",
        title: "Rockin Chicken Sales Dashboard",
        tech: "Power BI • Tableau Prep • POS Data",
        description: "Took raw point-of-sale exports from Rockin Chicken, a local Evansville restaurant, cleaned them in Tableau Prep, and built a Power BI dashboard showing top sellers, busiest days and hours, and sales trends.",
        mediaFolder: "RockinChicken",
    },

    // ---------- More Things I've Built ----------
    {
        id: "portfolio",
        section: "other",
        status: "done",
        title: "Portfolio Website",
        tech: "React • Vite • GitHub",
        description: "My portfolio website, which I update occasionally. A résumé can only hold so much, so why not build an entire archive of the things I've done?",
        link: "https://github.com/Angel0192/PersonalPortfolio",
        hideView: true,
    },
    {
        id: "property-manager",
        section: "other",
        status: "done",
        title: "Property Manager",
        tech: "Razor Pages • Docker • C#",
        description: "A project for CS458 at USI where we built a property management system using CRUD operations.",
        link: "https://github.com/Angel0192/CS458_PropertyManager",
        mediaFolder: "PropManager",
    },
    {
        id: "flash-cards",
        section: "other",
        status: "done",
        title: "Flash Cards Website",
        tech: "C# • Stacks • C# Web Forms",
        description: "This was my final group project for CS358 at USI, where I was in charge of the stack data structure behind a flashcard website built with C# Web Forms.",
        link: "https://github.com/Angel0192/CS358_Flashcard_Project_Stacks",
        mediaFolder: "FlashCards",
    },
    {
        id: "expense-tracker",
        section: "other",
        status: "done",
        title: "Expense Tracking iOS App",
        tech: "Swift • iOS Development",
        description: "Built with a focus on User Experience (UX) and data visualization, this iOS app was my entry in Apple's global Swift Student Challenge. It uses Swift to provide real-time spending analytics. I implemented custom logic for budget forecasting and used SwiftUI to create a fluid, responsive interface that turns raw financial data into actionable visual insights.",
        mediaFolder: "Expense",
    },
    {
        id: "online-ordering",
        section: "other",
        status: "done",
        title: "Online Ordering System",
        tech: "Swift • Google Firebase",
        description: "To help my parents' business compete with third-party ordering and delivery apps, I wanted to find a way to get their business out there without charging customers 30% in delivery fees, so I built a prototype of an online ordering system.",
        mediaFolder: "MazApp",
    },
    {
        id: "swerve-drive",
        section: "other",
        status: "done",
        title: "Swerve Drive Control System",
        tech: "Java • Robotics Programming",
        description: "For my FIRST Robotics team's competition robot, I led our high-stakes transition from traditional Tank Drive to a 4-module Holonomic Swerve system. This wasn't just a hardware swap—it required implementing complex trigonometric vector math in Java to synchronize independent steering and drive motors. I utilized PID controllers to eliminate mechanical latency, giving the robot 360° field-oriented maneuverability. (There are a lot of test videos!)",
        link: "https://github.com/Angel0192/HiFi_2024_Code",
        mediaFolder: "SwerveDrive",
    },
    {
        id: "young-adult-tuesday-night-app",
        section: "other",
        status: "in-progress",
        title: "Young Adult Tuesday Night App",
        tech: "React Native • JavaScript",
        description: "A cross-platform mobile app I'm building, front end and back end, for the Young Adult Tuesday Night group, targeting release on the App Store.",
        mediaFolder: "YoungAdultTuesdayNight",
    },
    {
        id: "usilang-interpreter",
        section: "other",
        status: "in-progress",
        title: "USILang Interpreter",
        tech: "Python • Interpreters",
        description: "I'm building an interpreter pipeline in Python for USILang, a custom programming language.",
        mediaFolder: "USILang",
    },
]

const VIDEO_EXT = /\.(mp4|webm|mov)$/i

// Attach the files found in each project's media folder
export const projectData = projects.map((project) => ({
    ...project,
    media: (mediaFolders[project.mediaFolder] ?? []).map((src) => ({
        type: VIDEO_EXT.test(src) ? 'video' : 'image',
        src,
    })),
}))

export const projectSections = [
    { key: "client", heading: "Websites & Dashboards" },
    { key: "other", heading: "More Things I've Built" },
]
