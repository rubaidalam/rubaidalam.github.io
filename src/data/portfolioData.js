import iiuc from "../assets/iiuc.png";


export const editorInfo = {
  name: "Rubaid Alam",
  role: "Video Editor",
  tagline:
    "I turn ideas into engaging visual experiences.",

    // for contact section
  whatsappNumber: "8801614840246",
  email: "rubaidalam48@gmail.com",
  location: "Chattogram, Bangladesh",

  // for cv download
  cvUrl: "/assets/Rubaid Alam - Video Editor CV.pdf",

  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
};

// export const skills = [
//   // Video & Motion
//   {
//     name: "Adobe Premiere Pro",
//     category: "Video & Motion",
//     icon: "/assets/Premiere-Pro.jpg",
//   },
//   {
//     name: "After Effects",
//     category: "Video & Motion",
//     icon: "/assets/after-effects.jpg",
//   },
//   {
//     name: "CapCut",
//     category: "Video & Motion",
//     icon: "/assets/capcut.png",
//   },

//   // Design
//   {
//     name: "Canva",
//     category: "Design",
//     icon: "/assets/canva.webp",
//   },
// ];

export const careerTimeline = [
  {
    type: "Career",
    period: "2024 - Present",
    title: "Freelance Video Editor",
    org: "YouTube Creators & Brands",
    location: "Chattogram, Bangladesh",
    logo: "", 
  },
  {
    type: "Career",
    period: "2024 - Present",
    title: "Freelance Video Editor",
    org: "YouTube Creators & Brands",
    location: "Chattogram, Bangladesh",
    logo: "", 
  },
  {
    type: "Education",
    period: "2023 - Present",
    title: "B.Sc (Engg.) in CSE",
    org: "International Islamic University Chittagong",
    location: "Chattogram, Bangladesh",
    logo: iiuc,
  },
  {
    type: "Education",
    period: "2023 - 2024",
    title: "B.Sc (Engg.) in CSE",
    org: "International Islamic University Chittagong",
    location: "Chattogram, Bangladesh",
    logo: "", 
  },
];

export const projects = [
  {
    id: 1,
    title: "Video Editor Showreel",
    category: "Commercial",
    //duration: "14:20",
    //views: "1.2M Views",
    thumbnail:
      "https://i.ytimg.com/vi/ICA0FzFn1eE/hqdefault.jpg",
    youtubeId: "ICA0FzFn1eE",
    //tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: 2,
    title: "Motion The Agency Sizzle Reel - Summer 2026",
    category: "Reels",
    //duration: "0:58",
    //views: "850K Views",
    thumbnail:
      "https://i.ytimg.com/vi/Bmr_1de_pvA/hqdefault.jpg",
    youtubeId: "Bmr_1de_pvA",
    //tools: ["After Effects", "CapCut Pro"],
  },
  {
    id: 3,
    title: "Sneaker Launch Commercial",
    category: "Commercial",
    //duration: "0:45",
    //views: "420K Views",
    thumbnail:
      "https://i.ytimg.com/vi/louVIwzmXr4/hqdefault.jpg",
    youtubeId: "louVIwzmXr4",
    //tools: ["DaVinci Resolve", "Premiere Pro"],
  },
  {
    id: 4,
    title: "Coastal Grade - Cox's Bazar",
    category: "Color Grading",
    //duration: "03:15",
    //views: "310K Views",
    thumbnail:
      "https://i.ytimg.com/vi/pSJwUis5jc8/hqdefault.jpg",
    youtubeId: "pSJwUis5jc8",
    //tools: ["DaVinci Resolve", "Audition"],
  },
  {
    id: 5,
    title: "Showeel 2025 | Buff Motion",
    category: "Commercial",
    //duration: "0:30",
    //views: "610K Views",
    thumbnail:
      "https://i.ytimg.com/vi/gQldOO6KiU8/hqdefault.jpg",
    youtubeId: "gQldOO6KiU8",
    //tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: 6,
    title: "SHOWREEL GRAPHIC DESIGN - STUDIOCONTRECOURANT",
    category: "Commercial",
    //duration: "0:30",
    //views: "610K Views",
    thumbnail:
      "https://i.ytimg.com/vi/W6ZDTqE6jWU/hqdefault.jpg",
    youtubeId: "W6ZDTqE6jWU",
    //tools: ["Premiere Pro", "After Effects"],
  },
  
];

const assetUrl = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const testimonials = [
  {
    name: "Alex Carter",
    role: "YouTuber (450K+ Subscribers)",
    quote:
      "Rubaid tightened my pacing and added clean motion callouts without overdoing effects. Average watch time went right up.",
    feedbackImage: assetUrl("assets/review/1st-review.jpeg"),
  },
  {
    name: "Tanvir Ahmed",
    role: "Founder, Nexa Digital",
    quote:
      "Reliable deadlines and sharp ad cuts. We got three variations for testing and our paid campaign click-through improved.",
    feedbackImage: assetUrl("assets/review/2nd-review.jpeg"),
  },
  {
    name: "Sarah Jenkins",
    role: "Podcast Host & Coach",
    quote:
      "He pulls the strongest moments out of long episodes and turns them into crisp vertical clips every week.",
    feedbackImage: assetUrl("assets/review/3rd-review.jpeg"),
  },
];
