import index from "./index.html";
import { DATA_DIR } from "./env";
import { ValidatePath, type ItemRequest } from "./types";

Bun.serve({
  routes: {
    "/": index,
    "/public/*": async (req) => {
      const pathname = new URL(req.url).pathname;
      if (ValidatePath(pathname) === null) {
        return new Response("Don't try to hack me please", { status: 451 });
      }
      const name = pathname.slice("/public/".length);
      const file = Bun.file(`${DATA_DIR}/${name}`);
      return (await file.exists())
        ? new Response(file)
        : new Response("Not found", { status: 404 });
    },
    "/v1/item": async (req: ItemRequest) => {
      if (ValidatePath(req.path) === null) {
        return new Response("Item can't exist", { status: 404 });
      }
    },
  },
  development: { hmr: true, console: true },
  fetch: () => new Response("Not found", { status: 404 }),
  port: process.env.AD_7_PORT ?? 3124,
});
