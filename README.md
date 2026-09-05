# AutoWire Academy

Interactive learning for automotive electrical systems and vehicle wiring.

AutoWire Academy is a frontend-only educational prototype. It teaches vehicle electrical basics
through the sequence **Learn → See → Connect → Test → Diagnose**: short beginner-friendly theory,
original simplified wiring diagrams you can click and animate, a circuit-building lab, a simulated
multimeter, fault-finding scenarios, quizzes and a progress dashboard.

## Tech stack

- React (JavaScript)
- Vite
- Tailwind CSS
- React Router

There is no backend, no database and no user account. Progress is saved in the browser with
`localStorage`.

## Run it locally

Requirements: Node.js 20 or newer.

```bash
npm install     # install dependencies
npm run dev     # start the development server (prints a http://localhost:5173 address)
npm run lint    # check the code for problems
npm run build   # create the production files in dist/
npm run preview # serve the production build locally
```

## Project structure

```
src/
├── components/   reusable pieces of interface (navbar, cards, diagram, multimeter, quiz …)
├── pages/        one file per route (Home, Learn, ModuleDetail, WiringLab, …)
├── data/         all educational content (modules, diagrams, quizzes, scenarios, sensors …)
├── context/      ProgressContext – shared learning progress
├── utils/        circuitLogic.js (diagram maths, answer checking) and progress.js (localStorage)
├── App.jsx       layout + routes
└── main.jsx      application entry point
```

## Educational disclaimer

AutoWire Academy provides simplified educational simulations. Diagrams are original teaching
drawings and do not represent any specific vehicle; all readings are simulated. Always follow the
vehicle manufacturer's service information and appropriate safety procedures when working on a real
vehicle.
