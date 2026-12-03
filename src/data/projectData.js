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
        description: "As ACM chapter president, I'm leading a student dev team building our chapter's website to showcase student projects, club work, and faculty research. We plan in Figma, track tasks like a real client project, and build in React with Git.",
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
        tech: "React • Vite • Github",
        description: "My portfolio website that I will be making changes to ocassionally. Resume's can only hold so much, so why not make an entire archive of things that I've done?",
        link: "https://github.com/Angel0192/PersonalPortfolio",
        hideView: true,
    },
    {
        id: "property-manager",
        section: "other",
        status: "done",
        title: "Property Manager",
        tech: "Razor Pages • Docker • C# ",
        description: "A project for CS458 at USI where we had to use CRUD operatons for a Property Management system.",
        link: "https://github.com/Angel0192/CS458_PropertyManager",
        mediaFolder: "PropManager",
    },
    {
        id: "flash-cards",
        section: "other",
        status: "done",
        title: "Flash Cards Website",
        tech: "C# • Stacks • C# Web Forms",
        description: "This project was for my final group project in USI's CS358. Where I was in charge of the Stack Data structure to create a flashcard website alongside C# Web forms. ",
        link: "https://github.com/Angel0192/CS358_Flashcard_Project_Stacks",
        mediaFolder: "FlashCards",
    },
    {
        id: "expense-tracker",
        section: "other",
        status: "done",
        title: "Expense Tracking iOS App",
        tech: "Swift • iOS Development",
        description: "Built with a focus on User Experience (UX) and data visualization, this iOS app utilizes Swift to provide real-time spending analytics. I implemented custom logic for budget forecasting and used SwiftUI to create a fluid, responsive interface that turns raw financial data into actionable visual insights.",
        mediaFolder: "Expense",
    },
    {
        id: "online-ordering",
        section: "other",
        status: "done",
        title: "Online Ordering System",
        tech: "Swift • Google Firebase",
        description: "To help my parents business against other online ordering and delivery systems, I was curious as to how I could help them still put their business out there without needing to upcharge customers 30% for delivery fees and built a prototype of an online ordering system",
        mediaFolder: "MazApp",
    },
    {
        id: "swerve-drive",
        section: "other",
        status: "done",
        title: "Swerve Drive Control System",
        tech: "Java • Robotics Programming",
        description: "I led my team’s high-stakes transition from traditional Tank Drive to a 4-module Holonomic Swerve system. This wasn't just a hardware swap—it required implementing complex trigonometric vector math in Java to synchronize independent steering and drive motors. I utilized PID controllers to eliminate mechanical latency, giving the robot 360° field-oriented maneuverability. (There is a lot of test videos)",
        link: "https://github.com/Angel0192/HiFi_2024_Code",
        mediaFolder: "SwerveDrive",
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
