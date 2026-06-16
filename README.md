# Vishal Kumar Gupta &mdash; Personal Portfolio Website

A modern, fully responsive personal portfolio website built with **HTML5, CSS3, and vanilla JavaScript**. It showcases my education, skills, and projects as a second-year B.Tech Computer Science Engineering student and aspiring Full Stack / MERN Stack Developer.

## Live Preview

Open `index.html` in any modern browser, or deploy the folder to GitHub Pages / Netlify / Vercel.

## Features

- Sticky, responsive navbar with smooth scrolling, active-link highlighting, and a mobile hamburger menu
- Hero section with an animated gradient ring around the profile photo and a quick stats summary
- About, Skills, Projects, and Contact sections with glassmorphism cards and scroll-reveal animations
- Five project cards (image, title, description, tech stack, GitHub button, demo button, hover animation)
- Contact form with client-side JavaScript validation (name, email format, message length)
- "Back to top" button and a `Download Resume` action in the hero
- Built with accessibility in mind: semantic HTML5, alt text, ARIA labels, visible keyboard focus, and `prefers-reduced-motion` support

## Tech Stack

- **HTML5** &mdash; semantic markup
- **CSS3** &mdash; custom properties (design tokens), Flexbox, CSS Grid, media queries, glassmorphism
- **JavaScript (ES6, vanilla)** &mdash; navigation behavior, IntersectionObserver-based scroll effects, form validation

## Folder Structure

```
week1-portfolio/
├── index.html
├── css/
│   ├── variables.css     # design tokens (colors, spacing, type, shadows)
│   ├── style.css         # core layout & component styles
│   └── responsive.css    # tablet & mobile breakpoints
├── js/
│   └── navigation.js     # navbar, scroll reveal, form validation
├── images/
│   ├── profile.jpg
│   ├── project1.jpg
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   └── project5.jpg
├── assets/
│   └── Vishal_Kumar_Gupta_Resume.pdf
├── README.md
└── .gitignore
```

## Sections

| Section  | Description |
|----------|-------------|
| Home     | Introduction, role, hero actions (View Projects / Download Resume) |
| About    | Education and a quick personal overview |
| Skills   | Languages, Web Technologies, Backend, Database, Core CS, and Tools |
| Projects | Flow State, AI Cyber Defense System, BuildAtlas AI, Urban Spoon, Portfolio Website |
| Contact  | Email, GitHub, LinkedIn, and a validated contact form |

## Customization

- Update colors, fonts, spacing, and radii in `css/variables.css`
- Replace project thumbnail placeholders in `images/` with real screenshots as projects are deployed
- Wire the contact form in `js/navigation.js` up to a backend or a service like Formspree/EmailJS to actually send messages

## Author

**Vishal Kumar Gupta**
B.Tech CSE (2nd Year), ABES Institute of Technology (ABESIT), Ghaziabad

- Email: vishugupta7376@gmail.com
- GitHub: [github.com/Vishal-9451](https://github.com/Vishal-9451)
- LinkedIn: [linkedin.com/in/vishal-kumar-gupta-056598296](https://www.linkedin.com/in/vishal-kumar-gupta-056598296)
