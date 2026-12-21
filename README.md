# Textured Three.js Cube

A small React and Three.js demo that renders a rotating 3D cube with a different image texture on each face. It is a browser-based graphics project built with React Three Fiber and Vite.

## Features

- Renders a 3D box with six image textures.
- Continuously rotates the cube around its horizontal and vertical axes.
- Uses a perspective camera in a React Three Fiber canvas.

## Technologies

- React 19
- Three.js
- React Three Fiber
- Vite
- JavaScript (ES modules)
- CSS

## Project structure

```text
cube-threejs/
├── public/
│   └── textures/       # Images intended for the cube faces
├── src/
│   ├── components/     # Cube mesh and materials
│   ├── core/           # Scene and camera components
│   ├── App.jsx         # Root React component
│   ├── App.css         # App styles
│   ├── index.css       # Global styles
│   └── main.jsx        # React entry point
├── index.html
├── package.json        # Dependencies and npm scripts
└── vite.config.js
```

## Run locally

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. The repository also defines `npm run build` to create a production build and `npm run preview` to preview that build locally.

## Dependencies

The application uses React and React DOM for the UI, Three.js for 3D rendering, and `@react-three/fiber` to integrate Three.js with React. `@react-three/drei` is also listed as a project dependency. Vite and its React plugin provide the development server and build tooling.

## Current source note

The checked-in source has path and filename-case mismatches: the app references a scene component under `src/components/` while the scene file is under `src/core/`; the scene references a custom camera module/name that does not match the camera file; and the cube texture URLs and letter case do not match the files under `public/textures/`. These references need to be aligned for the project to run as intended.

## Screenshots

The repository includes cube texture images, but no screenshots of the rendered application.
