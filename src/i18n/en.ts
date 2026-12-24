/** Interface text. Other languages must provide every key: see `Dictionary`. */
export const en = {
    language: { code: "EN", switchTo: "Read in English" },
    meta: {
        siteName: "Portfolio of Lucas Fonseca",
        description: "Welcome to the portfolio of Lucas Fonseca",
        imageAlt: "Default image of portfolio",
        ogLocale: "en_US",
        homeDescription: "Game & Software Developer",
    },
    profileAlt: "Photo of Lucas Fonseca",
    skipToContent: "Skip to content",
    header: {
        label: "Main navigation",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        toggleTheme: "Toggle dark mode",
    },
    nav: {
        label: "Main Navigation",
        socialLinks: "Social Media Links",
        home: "Home",
        experience: "Experience",
        projects: "Projects",
        about: "About Me",
        blog: "Blog",
    },
    footer: {
        label: "Site footer",
        nav: "Footer navigation",
        socialLinks: "Social media links",
        email: "Send email",
        github: "Visit Lucas Fonseca on GitHub",
        linkedin: "Visit Lucas Fonseca on LinkedIn",
    },
    hero: {
        label: "Professional profile and introduction",
        role: "Game & Software Developer",
        with: "with",
        years: "10+ years of experience",
        passion: ", passionate about games, code and art.",
        aboutLinkLabel: "View about me page",
        contact: "Contact Me",
        aboutMe: "About Me",
        beyondTheCode: "Beyond the Code",
        techStack: { text: "Tech", highlight: "Stack" },
        hobbies: ["Parkour", "Drums", "Coffee", "Music", "Movies", "Board Games"],
    },
    about: {
        passion: ", passionate about code and art.",
        heading: { text: "About", highlight: "me" },
    },
    experience: {
        heading: { text: "Work", highlight: "Experience" },
        label: "Professional experience",
        items: [
            {
                date: "June 2026 - Present",
                title: "Backend Developer",
                company: "Draiven",
                description:
                    "Developing a cutting-edge business platform powered by AI.",
            },
            {
                date: "November 2025",
                title: "Released Crafting Back Home",
                company: "Solo - Indie",
                description:
                    "Crafting Back Home is a small time-travel crafting game where you explore, collect materials, and combine them until you build the final piece.",
            },
            {
                date: "August 2025",
                title: "Released Rocket Lander",
                company: "Solo - Indie",
                description:
                    "Rocket Lander was my first solo project and my first using Godot. It's a skill-based landing challenge where you pilot a rocket trying to achieve the perfect touchdown.",
            },
            {
                date: "2022 - 2025",
                title: "Game Developer",
                company: "Bunch Inc.",
                description:
                    "Unity Game Developer focused on multiplayer games using Quantum. We've released several experiences and games to be played within Bunch app.",
            },
            {
                date: "2021 - 2022",
                title: "UX Designer",
                company: "LuizaLabs",
                description:
                    "Prototyped experiences to both improve existent in-house softwares and create new products.",
            },
            {
                date: "2018 - 2021",
                title: "Full Stack Engineer",
                company: "Stoq",
                description:
                    "Used many hats to develop new solutions to retail sector, mainly using React, Python, Postgres, among other technologies.",
            },
            {
                date: "2015 - 2018",
                title: "Game Developer",
                company: "Grumpy Panda Studios",
                description:
                    "Worked as a Game Programmer on Grand Shooter, an on-rails shooter for mobile devices that reached over 1.1 million downloads on Google Play. My responsibilities included developing core gameplay systems and creating internal tools to streamline production and improve team efficiency.",
            },
            {
                date: "2013 - 2015",
                title: "Game Developer Intern",
                company: "SEaD UFSCar",
                description:
                    "During my internship, I was responsible for developing and programming serious games using Unity, focusing on educational and training experiences.",
            },
        ],
    },
    projects: {
        heading: "Projects",
        more: "More projects",
        games: "Games",
        softwares: "Softwares",
        movies: "Movies",
        kinds: {
            short: "Short movie",
            videoclip: "Videoclip",
            teaser: "Teaser",
        },
    },
    contact: {
        title: "Do you have a game idea?",
        subtitle: "Let's work together.",
        button: "Contact Me",
    },
    blog: {
        title: "Games and projects blog",
        description: "A place to share my projects and thoughts.",
        readMore: "Read more",
        viewAll: "View all posts...",
        previous: "Previous Post",
        next: "Next Post",
        share: "Share",
        shareGroup: "Share on social media",
        shareOn: "Share on",
        by: "by",
        copied: "Copied",
    },
    toc: "Table of Contents",
    links: {
        itch: "Play on Itch.io",
        steam: "View on Steam",
        appStore: "Get it on iOS",
        browser: "Play in the browser",
        windows: "Play on Windows",
        dailymotion: "Watch on Dailymotion",
        genero: "Watch on Genero",
        website: "Visit the website",
    },
    playVideo: "Play",
    notFound: {
        heading: { text: "Page not", highlight: "found" },
        message: "The page you were looking for does not exist.",
        back: "Back to home",
    },
};

export type Dictionary = typeof en;
