import chatAppMockup from "@/public/mockups/chat-app-mockup.png";
import clothingShopMockup from "@/public/mockups/clothing-shop-mockup.png";
import sortingVisualizerMockup from "@/public/mockups/sorting-visualizer-mockup.png";

export const homepageContent = {
  navbar: {
    logo: {
      text: "PG",
      title: "Click to go back to top",
      href: "#intro",
    },
    resumeButton: {
      href: "/Pezhman-Ghavami-Resume.pdf",
      title: "Click to download my resume",
      text: "Resume",
    },
  },
  intro: {
    title: "Pezhman Ghavami",
    subtitle: "Senior Frontend Engineer",
    links: {
      github: {
        title: "Click to visit my github",
        href: "https://github.com/PezhmanGhavami",
      },
      linkedin: {
        title: "Click to visit my linkedin",
        href: "https://www.linkedin.com/in/pezhmanghavami",
      },
      email: {
        title: "Click to send me an email",
        href: "mailto:pejmanghavami@gmail.com",
      },
    },
  },
  workExperiences: {
    title: "Work Experience",
    data: [
      {
        id: 7,
        duration: "August 2025 – Present",
        jobTitle: "Frontend Engineer (Part-Time Contract) | TapsiFood",
        highlights: [
          "Independently architected and built all four Tapsi Chef frontends for employee ordering, corporate meal programs, restaurant operations, and internal administration.",
          "Engineered a Go bridge for USB, serial, and network receipt printers; isolated print and health polling from discovery rate limits and verified 120-job sequential batches with regression tests.",
          "Implemented checkout and wallet flows, meal budget controls, and vendor order reporting in Next.js and TypeScript.",
          "Established the initial Turborepo monorepo and shared packages for Tapsi Supply, TapsiFood's B2B grocery platform.",
          "Built a synced multi-agent harness across four repositories, standardizing reusable skills, MCP tool configs, pre-push checks, and drift validation for Claude Code, Cursor, and Antigravity.",
        ],
      },
      {
        id: 6,
        duration: "December 2025 – Present",
        jobTitle: "Frontend Engineer (Part-Time Contract) | Vitelize Health",
        highlights: [
          "Owned and built the Next.js back office from the ground up alongside mobile and backend teams, covering patient registration, case management, subscription payments, and refill requests.",
          "Decoupled payment confirmation from partner clinical case linkage and added an awaiting-payment queue so staff can confirm manual payments and assign medications before clinical records activate.",
        ],
      },
      {
        id: 5,
        duration: "January – July 2026",
        jobTitle: "Frontend Developer | EcoTrust",
        highlights: [
          "Rewrote React layouts across the investment app to preserve TanStack Query state during re-renders, eliminating recurring request retry loops.",
          "Delivered multiple UI redesigns, refactored legacy React views, and resolved recurring production errors surfaced in Sentry.",
        ],
      },
      {
        id: 4,
        duration: "November 2024 – June 2025",
        jobTitle: "Senior Full-Stack Engineer | MD.co.uk",
        highlights: [
          "Led development of a dual-renderer CMS platform featuring a Markdown template renderer, a drag-and-drop site builder, menu and form builders, and an extensible prebuilt UI component library, backed by a Laravel and MySQL REST API.",
          "Consolidated five legacy websites onto the new platform, improving page performance and SEO.",
          "Refactored the patient-clinician app, cutting 10,000+ duplicate UI lines with reusable components.",
        ],
      },
      {
        id: 3,
        duration: "July 2023 – November 2024",
        jobTitle: "Frontend Developer | Quarkino",
        highlights: [
          "Migrated legacy Vue 2 applications to Next.js and rebuilt the core product and two client web applications in React.",
          "Standardized frontend architecture with a reusable Next.js starter and consolidated frontend applications into a monorepo.",
          "Built an SDK for the company's headless CMS.",
        ],
      },
      {
        id: 1,
        duration: "May 2017 – February 2022",
        jobTitle: "Full-Stack Engineer and Co-Founder | Rayabot",
        highlights: [
          "Co-founded a trading software platform and led four developers and a UI/UX designer from initial build through launch.",
          "Built the React admin dashboard and wrote Jest tests across the admin and user dashboards.",
          "Created D3.js trade-log visualizations alongside custom indicators and automation for cTrader and TradingView.",
          "Optimized the core trading algorithm to run historical backtesting simulations 40% faster.",
        ],
      },
    ],
  },
  personalProjects: {
    title: "Personal Projects",
    buttons: {
      github: "See the code",
      liveVersion: "Checkout the live version",
    },
    data: [
      {
        id: 1,
        imageURL: clothingShopMockup,
        imageAlt: "Clothing Shop preview",
        name: "Clothing Shop",
        description:
          "An e-commerce prototype website, made to be a playground for trying out different kinds of tech. This website utilizes the best practices of Next.js such as SSG and ISR while taking advantage of the next image and next head modules to deliver lightning fast load times and amazing SEO.",
        techStack:
          "Next.js • React • Tailwind CSS • SWR • iron-session • Prisma • PostgreSQL • TypeScript",
        githubURL: "https://github.com/PezhmanGhavami/clothing-shop",
        liveURL: "https://clothingshop.pezhmangh.ir",
      },
      {
        id: 2,
        imageURL: chatAppMockup,
        imageAlt: "Chat App preview",
        name: "Chat App",
        description:
          "This is a prototype chat application. Like my other project, the purpose of this one is also testing out different tech but with real-time communications (Socket.IO and WebRTC) and more App like behavior.",
        techStack:
          "React • Tailwind CSS • SWR • React Router • simple-peer • Vite • Socket.IO • Express.js • iron-session • Prisma • PostgreSQL • TypeScript",
        githubURL: "https://github.com/PezhmanGhavami/chat-app",
        liveURL: "https://chatapp.pezhmangh.ir",
      },
      {
        id: 3,
        imageURL: sortingVisualizerMockup,
        imageAlt: "Sorting Visualizer preview",
        name: "Sorting Visualizer",
        description:
          "An app to visualize different sorting algorithms with the ability to rewind them to better understand how each algorithm works. Since there are a lot of re-renderings happening, optimization was an important aspect of development, by leveraging the useCallback hook I managed to create smoother re-renders, specially when rewinding through the results.",
        techStack: "React • Vite • TypeScript",
        githubURL: "https://github.com/PezhmanGhavami/sorting-visualizer",
        liveURL: "https://sortingvisualizer.pezhmangh.ir",
      },
    ],
  },
  // contact: {
  //   title: "Get in touch",
  //   subtitle:
  //     "If you'd like to build something cool together or have any questions, you can contact me through the ways listed below:",
  //   email: {
  //     buttonText: "Say hi via an Email",
  //     buttonTitle: "Click to send me an Email",
  //     href: "mailto:pejmanghavami@gmail.com",
  //   },
  //   linkedin: {
  //     buttonText: "Send me a message on Linkedin",
  //     buttonTitle: "Click to go to my Linkedin profile",
  //     href: "https://www.linkedin.com/in/pezhmanghavami",
  //   },
  // },
};

export type TWorkExperienceData =
  (typeof homepageContent.workExperiences.data)[0];
export type TPersonalProjectData =
  (typeof homepageContent.personalProjects.data)[0];
