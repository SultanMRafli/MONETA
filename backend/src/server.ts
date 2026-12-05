import { app } from "./app.js";
import service from "./service.mjs";

const port = service.port();

const server = app.listen(port, "0.0.0.0", () => {
  console.info(`MONETA api running on port ${port}`);
});

process.on("SIGTERM", () => {
  server.close();
});
