export const portfolioData = {
  profile: {
    name: "Alex Dev",
    roles: ["Full-Stack Developer", "React.js Enthusiast", "UI/UX Designer", "Problem Solver"],
    intro: "I am a passionate fresher full-stack developer dedicated to building responsive, user-friendly, and interactive web applications. With a strong base in React.js, Node.js, and modern CSS, I transform designs into seamless digital experiences.",
    resumeUrl: "#", // Will mock download
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com"
    },
    bio: "As a fresh graduate in Computer Science, I am eager to apply my technical skills in full-stack web development. I love building things for the web and learning new technologies to write clean, maintainable code. My primary focus is on modern Javascript ecosystems, specializing in React and Node.js.",
    objective: "To secure a challenging role as a Full-Stack Developer where I can contribute my programming skills, collaborate with creative minds, and build state-of-the-art web applications that drive real business impact."
  },
  
  skills: [
    { name: "HTML5", percentage: 95, category: "Frontend" },
    { name: "CSS3 / Tailwind", percentage: 90, category: "Frontend" },
    { name: "JavaScript (ES6+)", percentage: 85, category: "Frontend" },
    { name: "React.js", percentage: 88, category: "Frontend" },
    { name: "Node.js", percentage: 80, category: "Backend" },
    { name: "Express.js", percentage: 78, category: "Backend" },
    { name: "MongoDB", percentage: 75, category: "Backend" },
    { name: "Git & GitHub", percentage: 85, category: "Tools" }
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce shop with product catalog, cart persistence, category filtering, and mock checkout checkout checkout checkout flows.",
      tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      category: "Full Stack",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: 2,
      title: "Interactive Weather App",
      description: "Real-time weather forecaster with location search, auto-detection, weather charts, and dynamic background shifts based on atmospheric conditions.",
      tech: ["React.js", "CSS3", "OpenWeather API"],
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=800&auto=format&fit=crop",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: 3,
      title: "Real-Time Chat App",
      description: "Instant messaging client featuring private rooms, active status tracking, and emoji support with responsive responsive responsive styles.",
      tech: ["React.js", "Node.js", "Socket.io", "Express.js"],
      category: "Full Stack",
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=800&auto=format&fit=crop",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: 4,
      title: "Collaborative Task Manager",
      description: "A drag-and-drop Kanban task board supporting priorities, member assignments, due-dates, and state synchronization.",
      tech: ["React.js", "Tailwind CSS", "Framer Motion"],
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=800&auto=format&fit=crop",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    },
    {
      id: 5,
      title: "Glassmorphism Portfolio",
      description: "The very portfolio site you are viewing, showcasing custom particle effects, responsive navigation, and smooth Framer Motion transitions.",
      tech: ["React.js", "Tailwind CSS", "Framer Motion", "EmailJS"],
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com"
    }
  ],

  timeline: [
    {
      id: 1,
      title: "Full-Stack Web Development Intern",
      subtitle: "TechInnovations Solutions",
      duration: "Jan 2026 - April 2026",
      description: "Assisted in building responsive React applications, integrated REST APIs, and managed backend database operations with MongoDB. Improved site performance by 20%.",
      type: "experience"
    },
    {
      id: 2,
      title: "Bachelor of Technology in Computer Science",
      subtitle: "Apex Tech University",
      duration: "2022 - 2026",
      description: "Graduated with Honors. Specialization in software engineering and web application architectures. Participated in multiple national hackathons.",
      type: "education"
    },
    {
      id: 3,
      title: "Responsive Web Design Certification",
      subtitle: "FreeCodeCamp",
      duration: "2024",
      description: "Successfully mastered HTML5, CSS3, Flexbox, Grid, and responsive web design paradigms.",
      type: "education"
    }
  ],

  contact: {
    email: "alexdev@example.com",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA"
  }
};
