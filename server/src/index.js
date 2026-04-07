import { createApp } from "./app.js";

const { app, config } = createApp();

app.listen(config.port, () => {
  console.log(
    `Treasure Hunter API listening on http://localhost:${config.port}`,
  );
});
