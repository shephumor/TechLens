TechLens - Understand the Technology Around You

TechLens is an interactive web application designed to help users explore modern electronic devices and understand how their internal components work.
Instead of simply showing what a device looks like, TechLens allows users to explore the technology from the inside out - discovering components such as CPUs, GPUs, RAM, storage, batteries, displays and more.

Features
1. Device Search - Search and explore different electronic devices
2. Device Categories - Browse devices such as laptops, smartphones, and other technology
3. Component Exploration — Learn about the internal components of each device.
4. Detailed Explanations — Understand what each component does and why it is important. Interactive.
5. Interactive Component Pages — Explore individual components in detail.
6. Modern UI — Clean and user-friendly interface focused on making technical concepts easier to understand.

Technologies Used
HTML5 — Structure and content
CSS3 — Styling, layouts, animations, and responsive design
JavaScript — Dynamic functionality and data handling
React.js — Component-based UI development
Vite — Development server and build tool
Git & GitHub — Version control and project management

Project Structure
- (root) — original multi-page HTML/CSS/JS version (index.html, explore.html, device.html, component.html, about.html)
- techlens-react/ — React + Vite version of the app (actively developed)

Running the React version
  cd techlens-react
  npm install
  npm run dev       (development server)
  npm run build     (production build)
  npm run lint      (Oxlint)

React App Routes (React Router)
  /                              Home with device search
  /explore                       Browse and search all devices
  /categories                    Explore by technology
  /device/:deviceId              Device page with its internal components
  /device/:deviceId/:componentId Component detail page (overview, how it works, specs, connections, common problems)
  /troubleshoot                  Troubleshooting guides
  /about                         About TechLens

