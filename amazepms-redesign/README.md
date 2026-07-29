```markdown
<div align="center">

  <h1 align="center">🛡️ AMAZE PMSPL</h1>
  <p align="center">
    <strong>Enterprise Security & Facility Management Platform</strong>
  </p>
  <p align="center">
    A modern, high-performance web application engineered to showcase operations, service offerings, media galleries, and streamlined proposal requests for AMAZE PMSPL.
  </p>

  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-deployment">Deployment</a>
  </p>
  
  <br />
</div>

---

## 📖 Overview

**AMAZE PMSPL** is a full-stack corporate web application designed for physical security guarding, command center oversight, executive escort missions, and facility management services. Featuring a modern dark-mode UI, fluid micro-interactions, category-filtered media showcases, and an interactive proposal portal, it provides potential enterprise clients with a seamless digital experience.

---

## ✨ Key Features

- **Field Operations Gallery**: Interactive media grid featuring guard training, VIP convoy protocols, and CCTV command center oversight. Includes dynamic category filtering (`All`, `Guard Drills`, `VIP Security`, `Facility Ops`, `Command Center`) and a high-resolution Lightbox modal.
- **Interactive Proposal Portal**: Service inquiry platform with custom service selection pills, dynamic form validation, and interactive submission state handling.
- **Support & FAQ Hub**: Quick-action cards for direct contact lines, headquarters locations, emergency dispatch units, and an expandable FAQ accordion.
- **Fluid Motion & Animations**: Staggered scroll animations and exit/entrance transitions built with **Framer Motion** (`AnimatePresence`).
- **Responsive Dark UI**: Fully customized layout using Tailwind CSS designed across mobile, tablet, and high-density screens.
- **SPA Routing**: Production-ready rewrite configuration preventing `404` errors on deep route refreshes when hosted on cloud platforms.

---

## 🛠️ Tech Stack

| Domain | Technology / Library | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | [React 18](https://reactjs.org/) | Component-based UI library |
| **Build Tool** | [Vite](https://vitejs.dev/) | Next-generation, lightning-fast frontend tooling |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | Motion library for React micro-interactions |
| **Iconography** | [Lucide React](https://lucide.dev/) | Clean, scalable icon suite |
| **Deployment** | [Vercel](https://vercel.com/) | Cloud platform for static site deployment |

---

## 📂 Project Structure

```text
amazepms-redesign/
├── public/                     # Static public assets & icons
├── src/
│   ├── assets/                 # Images, logos, and media files
│   ├── components/             # Reusable UI components & animation wrappers
│   ├── hooks/                  # Custom React hooks
│   ├── layout/                 # Layout wrappers (Navbar, Footer, Shell)
│   ├── pages/                  # Route views (GalleryPage, ContactUs, ServicesPage, etc.)
│   ├── App.css                 # Application-specific styles
│   ├── App.jsx                 # Main layout and route definitions
│   ├── index.css               # Global Tailwind directives
│   └── main.jsx                # Application root entry point
├── .gitignore                  # Git untracked files configuration
├── eslint.config.js            # ESLint code style configuration
├── index.html                  # HTML entry template
├── package-lock.json           # Locked dependency tree
├── package.json                # Project dependencies & script definitions
├── README.md                   # Project documentation
├── vercel.json                 # Vercel SPA rewrite rules
└── vite.config.js              # Vite environment & plugin configuration

```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have the following installed on your machine:

* **Node.js**: `v18.0.0` or higher
* **npm**: `v9.0.0` or higher

### Installation & Local Setup

1. **Clone the Repository**
```bash
git clone [[[https://github.com/your-username/amazepms-redesign.git](https://github.com/your-username/amazepms-redesign.git)](https://github.com/areebalii/Dacitos--AmazonPMS.git)](https://github.com/areebalii/Dacitos--AmazonPMS.git)
cd amazepms-redesign

```


2. **Install Dependencies**
```bash
npm install

```


3. **Run Development Server**
```bash
npm run dev

```


Open `http://localhost:5173` in your browser to view the app live.

---

## 📦 Build & Production

To generate an optimized production build:

```bash
npm run build

```

To preview the production build locally:

```bash
npm run preview

```

The compiled output will be generated inside the `dist/` directory.

---

## ☁️ Deployment

This project is configured for single-click deployment on **Vercel**.

1. Push your project repository to GitHub / GitLab / Bitbucket.
2. Import the repository into your **Vercel Dashboard**.
3. Select **Vite** as the Framework Preset.
4. Keep the default settings:
* **Build Command:** `npm run build`
* **Output Directory:** `dist`


5. Click **Deploy**. The `vercel.json` file automatically handles single-page app (SPA) routing to prevent routing issues upon browser refreshes.

---

## 📄 License

This project is licensed under the [MIT License](https://www.google.com/search?q=LICENSE).

```

```