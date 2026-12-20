import iiuc from "/assets/edu/iiuc.png";
import cuet from "/assets/edu/cuet.webp";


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
    instagram: "https://www.instagram.com/rubai.alam.2?dmpr=YzM3YXFtZWhpcnVk",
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
    period: "2019 - 2021",
    title: "Higher Secondary Certificate",
    org: "Chittagong Engineering University School & College",
    location: "Chattogram, Bangladesh",
    logo: cuet, 
  },
];

export const projects = [
  {
    id: 1,
    title: "Cinematic Cut",
    category: "Cinematic",
    thumbnail: "https://i.ytimg.com/vi/SZYfAauiZvM/hqdefault.jpg",
    youtubeId: "SZYfAauiZvM",
  },
  {
    id: 2,
    title: "Podcast Edit",
    category: "Podcast",
    thumbnail: "https://i.ytimg.com/vi/lFtrR2Ab9Qo/hqdefault.jpg",
    youtubeId: "lFtrR2Ab9Qo",
  },
  {
    id: 3,
    title: "SaaS Promo 01",
    category: "SaaS",
    thumbnail: "https://i.ytimg.com/vi/nAt2Br566t0/hqdefault.jpg",
    youtubeId: "nAt2Br566t0",
  },
  {
    id: 4,
    title: "SaaS Promo 02",
    category: "SaaS",
    thumbnail: "https://i.ytimg.com/vi/E98t57-XHPk/hqdefault.jpg",
    youtubeId: "E98t57-XHPk",
  },
  {
    id: 5,
    title: "SaaS Promo 03",
    category: "SaaS",
    thumbnail: "https://i.ytimg.com/vi/pJI7-jwABAo/hqdefault.jpg",
    youtubeId: "pJI7-jwABAo",
  },
  {
    id: 6,
    title: "SaaS Promo 04",
    category: "SaaS",
    thumbnail: "https://i.ytimg.com/vi/6pESsxk1ybA/hqdefault.jpg",
    youtubeId: "6pESsxk1ybA",
  },
  {
    id: 7,
    title: "SaaS Promo 05",
    category: "SaaS",
    thumbnail: "https://i.ytimg.com/vi/29a_UH_N8oY/hqdefault.jpg",
    youtubeId: "29a_UH_N8oY",
  },
  {
    id: 8,
    title: "Talking Head 01",
    category: "Talking Head",
    thumbnail: "https://i.ytimg.com/vi/UIE3vLhAYWo/hqdefault.jpg",
    youtubeId: "UIE3vLhAYWo",
  },
  {
    id: 9,
    title: "Talking Head 02",
    category: "Talking Head",
    thumbnail: "https://i.ytimg.com/vi/sLsuBkX9O60/hqdefault.jpg",
    youtubeId: "sLsuBkX9O60",
  },
  {
    id: 10,
    title: "Shortform Content",
    category: "Shortform",
    thumbnail: "https://i.ytimg.com/vi/r8wttwA_zgI/hqdefault.jpg",
    youtubeId: "r8wttwA_zgI",
  },
  {
    id: 11,
    title: "Motion Graphics Short",
    category: "Motion Graphics",
    thumbnail: "https://i.ytimg.com/vi/ASbHbLX_p6w/hqdefault.jpg",
    youtubeId: "ASbHbLX_p6w",
  },
];

export const mographProjects = [
  {
    id: "mg-1",
    title: "MoGraph Piece 01",
    category: "MoGraph",
    thumbnail: "https://i.ytimg.com/vi/iYF3AFNRovA/hqdefault.jpg",
    youtubeId: "iYF3AFNRovA",
  },
  {
    id: "mg-2",
    title: "MoGraph Piece 02",
    category: "MoGraph",
    thumbnail: "https://i.ytimg.com/vi/oJ4mZuVgiSg/hqdefault.jpg",
    youtubeId: "oJ4mZuVgiSg",
  },
  {
    id: "mg-3",
    title: "MoGraph Piece 03",
    category: "MoGraph",
    thumbnail: "https://i.ytimg.com/vi/2Ds_2BtZPq8/hqdefault.jpg",
    youtubeId: "2Ds_2BtZPq8",
  },
  {
    id: "mg-4",
    title: "MoGraph Piece 04",
    category: "MoGraph",
    thumbnail: "https://i.ytimg.com/vi/VfItDgESTsY/hqdefault.jpg",
    youtubeId: "VfItDgESTsY",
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
