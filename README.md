# PollyGlot

PollyGlot is a responsive language translator built with React, Vite, and Express. It translates messages into German, Spanish, French, or Japanese using an OpenAI-compatible chat completions API.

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

Create a `.env` file in the project root with your provider configuration:

```env
AI_URL=https://api.openai.com/v1
AI_MODEL=your-model-name
AI_KEY=your-api-key
PORT=3001
```

`dotenv` loads this file when the Express server starts. Open [http://localhost:5173](http://localhost:5173) to use the app. Vite proxies `/api` requests to Express on port 3001. `npm start` starts the Express server alone.

## Translation API

`POST /api/translate` accepts a current message, its target language, and optional prior context:

```json
{
  "message": "And how do you say that more formally?",
  "targetLanguage": "French",
  "contextHistory": [
    { "role": "user", "content": "Good morning." },
    { "role": "assistant", "content": "Bonjour." }
  ]
}
```

Only the current `message` is translated. `contextHistory` is used to resolve references and maintain tone; only its most recent eight entries and up to 6,000 characters are sent to the model. The frontend keeps the visible translation history separately.

## Production build

```sh
npm run build
```

The compiled frontend is written to `dist/`. The frontend and Express server are separate; configure a production serving strategy when deploying them together.
