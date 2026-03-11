# Hari Raj - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Smooth Scrolling**: Navigate between sections with smooth animations
- **Sticky Navbar**: Always accessible navigation
- **Modern UI**: Clean and minimal design with hover animations
- **Three Main Sections**:
  - Home: Introduction with social links
  - About: Personal background and interests
  - Skills: Categorized skill cards with icons

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Customization

### Update Personal Information

- Edit `src/components/Home.jsx` to change name, title, and introduction
- Edit `src/components/About.jsx` to update the about section
- Update social media links in `src/components/Home.jsx`

### Modify Skills

Edit `src/components/Skills.jsx` to add or remove skills in different categories.

### Change Colors

The color scheme uses Tailwind's indigo and purple palette. You can customize colors in the component files or extend the theme in `tailwind.config.js`.

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## License

MIT
