# Harshal Meshram — Developer Portfolio

A responsive, single-page developer portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**—featuring a dark futuristic obsidian-and-purple aesthetic, sticky frosted-glass navigation, full-screen sections, and smooth scroll animations.

---

## ✨ Features

- **Single-Page Full-Viewport Layout:** Dedicated `100vh` sections for **Home**, **About**, **Skills**, **Projects**, and **Contact** with smooth anchor scrolling.
- **Sticky Glassmorphism Navbar:** Top navigation bar with active scroll-spy tracking, gradient CTA button, and a collapsible mobile menu.
- **Editorial Two-Column About Section:** Pairs a bold uppercase headline with a multi-paragraph story highlighting software engineering and Industrial IoT work.
- **4 Core Skill Pillars & 6 Featured Projects:** Showcases Full-Stack Web, Android & Java, IoT & Computer Vision, and Unity Game Development alongside 6 hands-on projects (**Finny**, **AerialEYE**, **3D Endless Runner**, **Jarvis Assistant**, **Smart Home Monitoring System**, and **Line Following Robot**).
- **Scroll-Reveal Animations:** Powered by the browser's native `IntersectionObserver` API for lightweight, GPU-friendly card transitions.
- **Direct Email Contact Form:** Pre-fills and opens the visitor's default email client using `mailto:` encoding.
- **Fully Responsive:** Adapts seamlessly across desktop, tablet (`960px`), and mobile (`560px`) viewports.

---

## 📁 Folder Structure

```text
harshal-portfolio/
├── index.html       # Semantic page structure and sections
├── style.css        # Custom properties, CSS Grid layouts, and responsive breakpoints
├── script.js        # Mobile menu toggle, scroll-spy, IntersectionObserver, and mailto handler
├── Me.png           # Hero portrait cutout image
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

No build tools, package managers, or dependencies are required.

1. Download or clone this repository into a folder.
2. Ensure `index.html`, `style.css`, `script.js`, and your portrait image (`Me.png`) are in the same directory.
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari) or run it with the **Live Server** extension in VS Code.

---

## 🛠️ Customization Guide

- **Portrait Image:** Replace `Me.png` with your own transparent-background PNG cutout and update the `src` attribute inside `.hero-right` in `index.html`.
- **Project Links:** Update the `href="https://github.com/"` links on each project card in `index.html` with your live repository or demo URLs.
- **Social Links:** Update the GitHub, LinkedIn, and Instagram URLs in the `<footer>` section of `index.html`.
- **Theme Colors:** Edit the CSS variables inside `:root` at the top of `style.css` (`--bg`, `--surface`, `--purple-bright`, `--pink`, `--coral`) to customize the color palette.

---

## 👨‍💻 Author

**Harshal Meshram**  
B.E. in Industrial IoT Engineering — Priyadarshini College of Engineering, Nagpur  
- **Email:** harshalm612@gmail.com  
- **Instagram:** [@harshal.meshram.01](https://www.instagram.com/harshal.meshram.01)