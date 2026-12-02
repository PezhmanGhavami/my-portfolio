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
    subtitle: "Full-Stack Engineer",
    summary:
      "I designed and built the frontends for four independently deployed Tapsi Chef apps. I have more than eight years of professional experience building web applications and services.",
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
        duration: "August 2025 - Present",
        jobTitle: "Front-End Engineer (Contract) | TapsiFood",
        highlights: [
          "Independently designed and built all four Tapsi Chef frontends for employee ordering, corporate meal programs, restaurant operations, and internal administration.",
          "Built a Go bridge for USB, serial, and network receipt printers. Fixed rate limits that interrupted large batches and added a 120-job regression test.",
          "Built checkout and wallet flows, meal budget controls, and vendor order reporting with Next.js and TypeScript.",
          "Established Tapsi Supply's initial monorepo with Turborepo and shared packages for its Next.js apps.",
          "Standardized coding-agent workflows across four repositories with reusable skills, synchronized instructions, and automated checks. Added Sentry monitoring to all four apps.",
        ],
      },
      {
        id: 6,
        duration: "December 2025 - Present",
        jobTitle: "Front-End Engineer (Contract) | Vitelize Health",
        highlights: [
          "Built workflows in the Next.js back office for patient registration, case management, and subscription payments.",
          "Added a queue for cases awaiting payment and tracked payments separately from case creation in the partner system.",
        ],
      },
      {
        id: 5,
        duration: "January - July 2026",
        jobTitle: "Front-End Developer | EcoTrust",
        highlights: [
          "Collaborated on several redesigns of the investment app and refactored the React code behind them.",
          "Helped resolve recurring frontend errors and warnings that appeared in Sentry and during normal use.",
          "Reworked TanStack Query's retry handling with the team to stop retry loops on failed requests.",
        ],
      },
      {
        id: 4,
        duration: "November 2024 - June 2025",
        jobTitle: "Senior Full-Stack Engineer | MD.co.uk",
        highlights: [
          "Led development of a drag-and-drop site builder with content management, menu and form builders, and image uploads.",
          "Consolidated legacy sites on the new platform and improved website performance and search visibility.",
          "Refactored a patient and clinician application and replaced duplicated interface code with reusable components.",
        ],
      },
      {
        id: 3,
        duration: "July 2023 - November 2024",
        jobTitle: "Front-End Developer | Quarkino",
        highlights: [
          "Migrated legacy Vue 2 applications to Next.js and helped rebuild the core product and client sites for ICIB and Depoint in React.",
          "Created a reusable Next.js starter and consolidated frontend applications in a monorepo.",
          "Built a software development kit for the company's headless content management system.",
        ],
      },
      {
        id: 1,
        duration: "May 2017 - February 2022",
        jobTitle: "Full-Stack Engineer and Co-Founder | Rayabot",
        highlights: [
          "Led a small engineering and design team that launched a trading software platform.",
          "Built a React admin dashboard and wrote Jest tests for the admin and user dashboards.",
          "Built D3.js visualizations for trade logs and developed trading indicators and automation for cTrader and TradingView.",
          "Optimized the trading algorithm to run historical simulations faster.",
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
