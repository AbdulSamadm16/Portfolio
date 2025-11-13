import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications. With 5 years of hands-on experience, I have honed my skills in front-end technologies like React and Next.js, as well as back-end technologies like Node.js, MySQL, PostgreSQL, and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I’m a passionate and versatile Full Stack Developer with a strong interest in building responsive and user-friendly web applications. I’ve gained hands-on experience working with technologies like React,s Express, and MongoDB, and I’m constantly expanding my skills through real-world projects and continuous learning.

My journey in web development started with a curiosity to understand how modern websites and applications work, which has now grown into a focused career path. I enjoy turning ideas into functional and visually appealing solutions, and I thrive in collaborative environments where I can learn and contribute.

Outside of coding, I enjoy exploring new technologies, learning modern frameworks, and building side projects that challenge my creativity and problem-solving skills.`;

export const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description: `Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  {
    year: "2022 - 2023",
    role: "Frontend Developer",
    company: "Adobe",
    description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  },
  {
    year: "2021 - 2022",
    role: "Full Stack Developer",
    company: "Facebook",
    description: `Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
    technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  },
  {
    year: "2020 - 2021",
    role: "Software Engineer",
    company: "Paypal",
    description: `Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.`,
    technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  },
];

export const PROJECTS = [
  {
    title: "Toast Project",
    image: project1,
    description:
      " Designed a scalable toast notification system leveraging React Context API, enabling dynamic variants, real-time updates, and smooth dismiss interactions.",
    technologies: ["HTML", "Bootstrap", "React"],
    link : "https://react-toast-dusky.vercel.app/"
  },
  {
    title: "Wordle Game",
    image: project2,
    description:
      "Built an interactive, modular gameplay experience powered by React Hooks, featuring dynamic real-time feedback for enhanced user engagement.k",
    technologies: ["HTML", "CSS", "React",],
    link:"https://wordle-game-two-wine.vercel.app/"
  },
  {
    title: "JWT project",
    image: project3,
    description:
      "A secure role-based authentication system built with Express, MongoDB, and JWT, featuring access/refresh token management, admin control, and rate-limiting protection.",
    technologies: ["HTML", "CSS", "React", "MongoDB","Express.js"],
    link : "https://jwt-frontend-lovat.vercel.app/"
  },
  
];

export const CONTACT = {
  address: "📍India,TamilNadu,coimbatore ",
  phoneNo: "📞 +91 936 196 0103 ",
  email: "📧 abdulsamadm0101@gmail.com",
};