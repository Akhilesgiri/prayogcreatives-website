# PRAYOG Creatives Website

This repository contains the source code for the **PRAYOG Creatives** website, a premium design and development studio specializing in brand identity, UI/UX design, website development, and mobile app development.

## 🌟 Key Features

- **Premium Aesthetics:** Modern, dark-themed UI with glassmorphism effects, dynamic gradients, and smooth scroll animations.
- **Optimized Assets:** Extensive use of `.webp` formats for lightning-fast loading of high-resolution creatives.
- **Interactive Timelines:** Features a custom CSS/JS scroll-triggered timeline animation that perfectly syncs glowing step indicators with a seamless 10-second comet trail loop.
- **Dedicated Portfolios:** Individual project pages tailored for Ads, Branding, Video Editing, and Web Development.

## 📂 Project Structure

The project is a lightweight static website built with pure HTML, CSS, and Vanilla JavaScript.

* `index.html`: The main landing page featuring services, pricing, and the interactive "How We Work" timeline.
* `project-ads.html`: Portfolio page for Ad Creatives.
* `project-branding.html`: Portfolio page for Logo & Branding.
* `project-video.html`: Portfolio page for Video Editing.
* `project-website.html`: Portfolio page for Web Design.
* `style.css`: The central, global stylesheet containing all keyframes, layouts, and responsive queries.
* `script.js`: Contains JavaScript logic, specifically `IntersectionObserver` triggers for scroll animations.
* `assets/`: Directory containing all `.webp`, `.png`, and `.mp4` assets used across the site.

## 🚀 Setup & Running Locally

Since this is a static website, no complex build tools (like npm or Webpack) are required. You can simply open the `index.html` file in any modern web browser to view the site.

For the best development experience (to avoid local file CORS restrictions), it is recommended to use a local development server.

**Using VS Code Live Server (Recommended):**
1. Install the "Live Server" extension in VS Code.
2. Right-click on `index.html` and select **"Open with Live Server"**.

**Using Python:**
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## 🛠️ Technologies Used

* HTML5 (Semantic Structure)
* CSS3 (Flexbox, Grid, Keyframes, Custom Variables)
* Vanilla JavaScript (ES6, Intersection Observers)
