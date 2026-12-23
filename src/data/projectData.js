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
  caseStudy: optional { sections: [{ heading, body?, bullets?, numbered? }], note? }
            shown below the carousel in the project popup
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
        status: "done",
        title: "Rockin' Chicken Sales Dashboard",
        tech: "Power BI • Tableau Prep • DAX",
        description: "I turned 2.5 years of raw point-of-sale data from Rockin' Chicken, a local Evansville restaurant, into a Power BI dashboard that shows when customers buy, what they buy, and how they order.",
        mediaFolder: "RockinChicken",
        caseStudy: {
            sections: [
                {
                    heading: "The Goal",
                    body: "Help Rockin' Chicken's management make staffing, menu, and promotion decisions using their own sales data from May 2024 to November 2026.",
                },
                {
                    heading: "Cleaning the Data",
                    body: "I used Tableau Prep to turn the POS export into three clean tables (orders, items, and payments).",
                    bullets: [
                        "Removed customer names, phone numbers, and card info before any analysis",
                        "Kept only completed orders, removing 202 cancelled orders and 385 voided items",
                        "Attached add-ons to each item so their sales could be measured",
                        "Grouped 105 menu items into categories that match the restaurant's menu",
                    ],
                },
                {
                    heading: "Building the Dashboard",
                    body: "In Power BI, I built a star schema with a Dates table and wrote DAX measures for food sales, order count, average ticket, and add-on sales.",
                },
                {
                    heading: "What I Found",
                    bullets: [
                        "Lunch (11AM–2PM) brings in about 42% of orders, and Friday is the busiest day",
                        "Sandwiches, platters, chicken, and bowls make up 61% of food sales",
                        "Add-ons bring in about 1 of every 6 dollars",
                        "In-store makes up about 94% of sales, but online orders have the highest average ticket and the drive-thru has the lowest",
                    ],
                },
                {
                    heading: "My Recommendations",
                    numbered: true,
                    bullets: [
                        "Schedule the most staff for 11AM–2PM, especially on Fridays",
                        "Train staff, especially at the drive-thru, to offer drinks and add-ons",
                        "Promote online and delivery ordering",
                        "Expand the lunch specials and the loyalty program",
                        "Run a winter promotion for November and December",
                    ],
                },
            ],
            note: "CIS 333 class project built with real POS data, shared with the owner's permission.",
        },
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
