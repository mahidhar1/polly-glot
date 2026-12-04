import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: "16kb" }));

app.listen(port, () => {
  console.log(`PollyGlot Express server listening on http://localhost:${port}`);
});
