import index from "./index.html";
Bun.serve({
  routes: {
    "/": index,
  },
  development: { hmr: true, console: true },
  port: process.env.AD_7_PORT ?? 3124,
});
