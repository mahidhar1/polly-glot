# PollyGlot

PollyGlot is a responsive language translator UI built with React, Vite, and Express. The interface lets users enter an English message and choose Spanish, French, or Japanese. The result screen currently uses the sample translation shown in the Figma design; no translation API or Express route is implemented yet.

## Requirements

- Node.js 20 or newer

## Run locally

```sh
npm install
```

Start the React development server and Express scaffold:

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite serves the frontend on port 5173 and Express listens on port 3001. To change the Express port, set the `PORT` environment variable. `npm start` starts the Express server alone.

## Production build

```sh
npm run build
```

The compiled frontend is written to `dist/`. The frontend and Express server are separate in this starter; configure a production serving strategy when implementing the backend.
