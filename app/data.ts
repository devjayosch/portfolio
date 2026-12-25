export type Project = {
  title: string;
  text: string;
  year: number;
  url: string;
};

type PortfolioData = {
  name: string;
  about: string[];
  links: { label: string; url: string }[];
  projects: Project[];
};


export const data: PortfolioData = {
  name: "Jayosch",
  about: [
    `Hi! I'm Jay, a student and aspiring software engineer from Germany. I'm interested in software development, cybersecurity, and UI/UX design.

Currently, I'm working on personal projects, improving my programming skills, and exploring new technologies. I've previously worked with web development, Python, JavaScript, C#, and Roblox game development.`,
  ],
  links: [
    { label: "GitHub", url: "https://github.com/devjayosch" },
    { label: "X", url: "https://x.com/devjayosch" },
    { label: "E-Mail", url: "mailto:developerjay001@gmail.com" },
  ],
  projects: [
    {
      title: "Lyricly",
      text: "A Python application that displays real-time lyrics for the song you're currently listening to. It also includes features like track skipping and volume control.",
      year: 2026,
      url: "https://github.com/devjayosch/Lyricly",
    },
    {
      title: "Zero API",
      text: "A Discord API project I'm currently developing, focused on retrieving and displaying user statistics.",
      year: 2026,
      url: "#",
    },
  ],
};
