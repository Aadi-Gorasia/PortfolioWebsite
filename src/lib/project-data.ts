export interface Project {
  slug: string;
  title: string;
  year?: string;
  role?: string;
  category: string;
  status: string;
  coverImage?: string;
  tech?: string[];
  description: string;
  challenge: string;
  solution: string;
  links?: { label: string; href: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "sox",
    title: "SOX",
    category: "Multiplayer software",
    status: "Playable",
    tech: ["React", "Node.js", "Socket.IO", "MongoDB"],
    description: "I took a version of Ultimate Tic-Tac-Toe I played with friends at school and put it online. SOX has timed matches, matchmaking, computer opponents, and move-by-move review.",
    challenge: "The previous move determines which of nine boards you can play in next. The engine has to track that constraint when evaluating a position, and players need to understand why it recommends a move.",
    solution: "The engine skips equivalent rotations and reflections at the root. In one symmetric opening fixture, that reduced the number of searched nodes from 1,492 to 376 at the same depth and score. Reviews expose the suggested line, search depth, and proof status. Players can reconnect to a live game while the same backend process is running.",
    links: [
      { label: "Play SOX", href: "https://soxc.vercel.app/" },
      { label: "Source code", href: "https://github.com/Aadi-Gorasia/SOX" },
      { label: "Engine and benchmark notes", href: "https://github.com/Aadi-Gorasia/SOX/blob/main/server/engine/README.md" },
    ],
  },
  {
    slug: "jee-prep-agent",
    title: "JEEPrepAgent",
    category: "Study automation",
    status: "Local prototype",
    tech: ["Python", "Ollama", "macOS"],
    description: "I wanted one PDF to open each morning instead of piecing together assignments, test notices, and textbook pages by hand.",
    challenge: "The system has to tell scheduled work apart from backlog, find the corresponding pages, and recognize when a worksheet is too ambiguous to grade with confidence.",
    solution: "The workflow combines coursework and exam notices, assembles a practice packet, and uses Ollama on my Mac for planning and review. In one documented pilot it built a chemistry packet and withheld a grading verdict when it could not locate the exact question boundaries.",
    links: [{ label: "Source and workflow notes", href: "https://github.com/Aadi-Gorasia/JEEPrepAgent" }],
  },
  {
    slug: "aerodeck",
    title: "AERODECK",
    category: "Mechanical CAD",
    status: "CAD assembly",
    tech: ["Autodesk Fusion", "Assembly joints", "Motion Links"],
    description: "A one-metre quadcopter concept with retractable landing gear and a movable battery compartment designed around a variable payload.",
    challenge: "The landing gear has to fold into the frame without breaking its linkage, while the battery and central payload have room to move and be serviced.",
    solution: "I used a Fusion assembly with linked motion to study how the legs deploy and retract. The movable battery is part of the centre-of-gravity concept. I opened and checked the completed assembly in Fusion. The work is at the CAD stage.",
  },
  {
    slug: "a-star-path-finding",
    title: "A* Pathfinding Visualizer",
    category: "Algorithms",
    status: "Source available",
    coverImage: "/a*pathfindingalgorithm.png",
    tech: ["Python", "Pygame", "A* search"],
    description: "A small interactive program that shows how A* finds a route through a maze.",
    challenge: "A finished path hides how the algorithm got there. I wanted to make the search visible.",
    solution: "The program loads a maze from a file and lets you choose a start and an end point. It highlights the explored cells separately from the final route.",
    links: [{ label: "Source code", href: "https://github.com/Aadi-Gorasia/PathFindingAlgorithm" }],
  },
  {
    slug: "shield-elasticity",
    title: "Shield Bounce and Elasticity",
    category: "Experimental physics",
    status: "School team project",
    description: "My team investigated how a shield prototype bounced and recovered its shape after impact.",
    challenge: "We wanted to see how the behaviour of our own materials compared with a reference build.",
    solution: "We tested a prototype with an aluminium plate, a plastic rim, and an elastic layer made from erasers. I documented the setup, material choices, observed readings, and comparison calculations in the team report.",
  },
  {
    slug: "gesture-control-car",
    title: "Gesture Control Car",
    category: "Electronics",
    status: "Hardware experiment",
    coverImage: "/gesturecontrolcar.png",
    tech: ["Arduino Nano", "Soldering"],
    description: "A group hardware project that I wrote about after a soldering session went wrong.",
    challenge: "Four of us took turns trying to attach three wires to a Nano. The board briefly lit up after we connected the battery, then began to smoke.",
    solution: "We disconnected the battery. I recorded what happened in a build note, including the moment we mistook a lit LED for a successful test.",
  },
];
