import { buildApp } from "./app";
import { env } from "./config/env";

const app = buildApp();

app.listen(env.API_PORT, () => {
  console.log(`API listening on http://localhost:${env.API_PORT}`);
});
