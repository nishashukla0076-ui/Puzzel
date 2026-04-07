const DEFAULT_PORT = 4000;
const DEFAULT_CLIENT_ORIGIN = "http://localhost:5173";

export function getServerConfig() {
  return {
    port: Number(process.env.PORT) || DEFAULT_PORT,
    clientOrigin: process.env.CLIENT_ORIGIN || DEFAULT_CLIENT_ORIGIN,
    nodeEnv: process.env.NODE_ENV || "development",
  };
}
