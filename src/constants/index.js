import {
  novalearn,
  ponggame,
  portfolio,
  backend,
  creator,
  coursera,
  hr,
  cp,
  fcc,
  mobile,
  web,
  ideas,
  concepts,
  designs,
  code,
  aiii,
  codeclause,
  udemy,
  imarticus, 
  whatsapp,
  clickchat,
  bank,
  trailer,
  resume,
  cnn,
  sign
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Developer",
    icon: web,
  },
  {
    title: "Web Developer",
    icon: mobile,
  },
  {
    title: "AI / ML Engineer",
    icon: aiii,        // ← use an ML icon here
  },
  {
    title: "Data Analyst",
    icon: creator,
  },
];
const achievements = [
  {
    title: "CodeClause Internship",
    company_name: "CodeClause",
    icon: codeclause,
    iconBg: "#383E56",
    date: "2024",
    points: [
      "Worked on full-stack web development projects using React, Node.js, and modern UI frameworks.",
      "Built dynamic, scalable web applications with real-world features and clean, modular design.",
      "Learned professional practices such as Git workflows, deployment, debugging, and production-ready coding."
    ],
    credential: [],
  },
  {
    title: "Web Development Bootcamp – Udemy",
    company_name: "Udemy",
    icon: udemy,
    iconBg: "#383E56",
    date: "2023",
    points: [
      "Mastered HTML, CSS, and JavaScript for building dynamic web interfaces.",
      "Learned how to create responsive, professional-grade websites.",
      "Gained practical experience designing modern UI layouts and components."
    ],
    credential: [],
  },
  {
    title: "Android App Development – Imarticus Learning",
    company_name: "Imarticus",
    icon: imarticus,
    iconBg: "#00aaff",
    date: "2024",
    points: [
      "Learned Java and Android Studio to build mobile applications.",
      "Built a Snapchat-like app with camera integration, image filters, and user interaction features.",
      "Understood how real Android apps are developed, tested, and published."
    ],
    credential: [],
  },
  {
    title: "Complete Python Pro Bootcamp – Udemy",
    company_name: "Udemy",
    icon: udemy,
    iconBg: "#383E56",
    date: "2023",
    points: [
      "Built strong foundations in Python, OOP, automation scripts, and APIs.",
      "Learned how to solve problems using clean and efficient Python code.",
      "Gained hands-on experience building mini-projects and automation tools."
    ],
    credential: [],
  },
  {
    title: "Machine Learning, Deep Learning & NLP Bootcamp – Udemy",
    company_name: "Udemy",
    icon: udemy,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Learned ML algorithms, CNNs, NLP models, transformers, and DL workflows.",
      "Built end-to-end AI pipelines for classification, prediction, and detection tasks.",
      "Gained confidence creating production-ready ML/DL applications."
    ],
    credential: [],
  },
];
// Removed testimonials completely
// const testimonials = [];
const projects = [
  {
    name: "COVID-19 Detection using CNN",
    description:
      "A deep learning system built using CNN architectures (VGG16, ResNet50, Xception) for COVID-19 detection from chest X-rays. Integrated into a full-stack Django web application.",
    tags: [
      { name: "CNN", color: "blue-text-gradient" },
      { name: "TensorFlow", color: "green-text-gradient" },
      { name: "Django", color: "pink-text-gradient" },
    ],
    image: cnn,
  },

  {
    name: "React Movie Trailer App",
    description:
      "A dynamic movie trailer application built with React that fetches movie data and trailers using external APIs. Users can search movies and instantly watch official trailers directly within the app.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "API", color: "green-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    image: trailer,
    source_code_link: "https://github.com/Mastertharun/movie-trailer-app",
  },

  {
    name: "To-Do List App",
    description:
      "A clean & responsive task management system built using React.js with real-time UI updates and persistent storage.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "JavaScript", color: "green-text-gradient" },
    ],
    image: portfolio,
    source_code_link: "https://github.com/Mastertharun/Keeper-App",
  },

  {
    name: "Resume Builder App",
    description:
      "An interactive resume builder that lets users design, edit, and download resumes in clean modern templates.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node", color: "pink-text-gradient" },
    ],
    image: resume,
    source_code_link:"https://github.com/Mastertharun/React-movie-trailer-app"
  },

  {
    name: "WhatsApp Chat Analysis (LSTM + Streamlit)",
    description:
      "A full NLP pipeline for WhatsApp chat analytics including sentiment analysis, visualization dashboards, and LSTM-based message prediction.",
    tags: [
      { name: "LSTM", color: "green-text-gradient" },
      { name: "Streamlit", color: "pink-text-gradient" },
      { name: "NLP", color: "blue-text-gradient" },
    ],
    image: whatsapp,
    source_code_link: "https://github.com/Mastertharun/Whatsapp_Chat_Analysis",
  },

  {
    name: "Bank Complaints Classification (NLP)",
    description:
      "An AI system that classifies customer complaints using TF-IDF features with machine learning models such as RandomForest, SVM, and XGBoost.",
    tags: [
      { name: "NLP", color: "pink-text-gradient" },
      { name: "SVM", color: "green-text-gradient" },
      { name: "XGBoost", color: "orange-text-gradient" },
    ],
    image: bank,
  },

  {
    name: "ClickChat – Android Messaging App",
    description:
      "A real-time Android chat application inspired by WhatsApp, featuring user authentication, instant messaging, and cloud-based data storage.",
    tags: [
      { name: "Android", color: "green-text-gradient" },
      { name: "Java", color: "blue-text-gradient" },
      { name: "Firebase", color: "pink-text-gradient" },
    ],
    image: clickchat,
  },

  {
    name: "Sign Language Detection System",
    description:
      "A computer vision-based system that detects and interprets hand gestures for sign language using deep learning and real-time camera input.",
    tags: [
      { name: "Computer Vision", color: "blue-text-gradient" },
      { name: "Deep Learning", color: "green-text-gradient" },
      { name: "OpenCV", color: "pink-text-gradient" },
    ],
    image: sign,
  },
];


const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  { text: "Concepts", imgPath: concepts, font: "'Courier New'" },
  { text: "Designs", imgPath: designs, font: "'Times New Roman'" },
  { text: "Code", imgPath: code, font: "'Fira Mono'" },
];

export { achievements, projects, services, words };