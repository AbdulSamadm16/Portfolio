# Abdul Samad — Personal Portfolio Website

A clean, modern, interactive MERN Stack / Full Stack Developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Live Demo & Deployment Target

- **Deploy Target**: Vercel
- **Live Featured Projects**:
  - [EduCore LMS](https://educore-frontend-gamma.vercel.app)
  - [Wordle Game](https://wordle-game-two-wine.vercel.app/)
  - [JWT Login Panel](https://jwt-frontend-lovat.vercel.app/)

---

## 🛠️ Tech Stack & Features

- **Frontend**: React 18, Vite, Tailwind CSS v3, Framer Motion
- **Icons**: React Icons (`react-icons`)
- **Theme**: System-aware Dark Mode with manual toggle and `localStorage` persistence
- **Contact Form**: Formspree integration (`VITE_FORMSPREE_ID`)
- **Accessibility**: Semantic HTML, visible focus rings, system `prefers-reduced-motion` compliance
- **SEO & Performance**: Open Graph tags, Twitter Cards, Google Fonts (`Outfit` & `Inter`)

---

## 📦 Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AbdulSamadm16/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_FORMSPREE_ID=xvkpaqqe
   ```

4. **Run Dev Server**:
   ```bash
   npm run dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📝 How to Update Portfolio Content & Data

All portfolio data, projects, skills, biography text, and social links are centralized in a single file:

```
src/data/portfolioData.js
```

### 1. Updating Projects
Edit the `PROJECTS` array in `src/data/portfolioData.js`:
```js
export const PROJECTS = [
  {
    id: "your-project-id",
    title: "Project Name",
    subtitle: "Project Subtitle",
    description: "Brief overview...",
    solution: "Engineering focus & key technical solutions...",
    image: projectImg,
    technologies: ["React", "Node.js", "MongoDB"],
    demoLink: "https://your-demo-url.vercel.app",
    githubLink: "https://github.com/AbdulSamadm16",
    featured: true,
  },
];
```

### 2. Updating Resume PDF
Replace the file at:
```
public/Abdul_Samad_Resume.pdf
```

---

## 📄 License

MIT © [Abdul Samad](https://github.com/AbdulSamadm16)
