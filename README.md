# 🌌 Harshita Nagpal — Interactive Developer Portfolio

A premium, highly interactive single-page developer portfolio website built using **React**, **Vite**, **Tailwind CSS (v4)**, and **Framer Motion**. Optimized for speed, visuals, and responsiveness.

---

## ✨ Features & Visual Interactions

### 🎬 Timed Splash Intro
* **Jumping Avatar & Ground Shadow:** The 3D avatar hops into the center of the screen with a bouncy entrance animation, casting a realistic dynamic ellipse shadow underneath that scales with height.
* **Comic Speech Bubble:** A custom speech bubble fades in above the avatar and types out `"Hi, I'm Harshita! 👋"` letter-by-letter with a blinking typing cursor.
* **Waving Emoji:** A large hand emoji waves next to the bubble twice then settles into position.
* **Skip Option:** Recruiters or recurring visitors can hit "Skip →" in the bottom-right corner to bypass the intro sequence instantly.

### 🎭 Hero Section
* **Marquee Ticker:** Continuously scrolls greetings and roles.
* **Split Header:** Giant `"Full Stack"` and `"Developer"` split headings animate in from either side on load.
* **Centered Avatar:** Positioned centrally in the hero layout with border styles.
* **Stats Counter:** Circular indicator showing years of experience, projects, and active contributions.

### 📚 Structure & Sections
* **Interactive Table of Contents:** Smooth-scrolling navigation utilizing custom styled hover cards.
* **Featured Projects:** Grid layout featuring custom gradient project cards for:
  1. **Enso AI** (AI Mental Wellness Platform)
  2. **VoxAI** (Real-Time Voice Translator)
  3. **Ai_deepfake** (AI-powered Deepfake Detection System)
  4. **AI Legal Assistance System** (AI Legal simplified guide)
* **Open Source Section (GSSoC '26):** Showcasing contributions to repositories like **HELPDESK.AI**, **PixelTruth**, and **DevTrack**.
* **Education & Contact:** Details highlighting B.Tech CSE at GLA University and direct social hooks (LinkedIn, GitHub, Codolio, LeetCode, and Email).

---

## 🛠️ Tech Stack

* **Framework:** React 18 + Vite (fast HMR support)
* **Styling:** Tailwind CSS v4 (native CSS-variable `@theme` overrides)
* **Animations:** Framer Motion (page scroll reveals, transitions, layout animations)
* **Icons:** Custom SVGs and inline iconography

---

## 🚀 Quick Start

### 1. Prerequisites
Make sure you have Node.js installed on your machine.

### 2. Clone and Install Dependencies
```bash
# Clone the repository
git clone https://github.com/harshitanagpal05/Portfolio.git

# Navigate into the project folder
cd Portfolio

# Install dependencies
npm install
```

### 3. Run Locally
Start the local development server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### 4. Build for Production
Create an optimized production bundle:
```bash
npm run build
```

---

## 🎨 Customizing Content

All text, links, projects, and social media mappings are centralized in a single file for easy updates:

* **Location:** [`src/data.js`](file:///Users/harshitanagpalicloud.com/Code/Projects/Portfolio/src/data.js)

To update your social handles, project links, or biography text, simply open `src/data.js` and modify the fields in the `personalInfo` or `portfolioItems` exports.

---

## 📄 License
This project is open-source and available under the **MIT License**.
