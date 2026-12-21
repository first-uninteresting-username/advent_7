import index from "./index.html";
import { DATA_DIR } from "./env";
import sharp from "sharp";
import { ValidatePath, type ItemResponse } from "./types";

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
    "/v1/item": {
      POST: async (req) => {
        const form = await req.formData();
        const path = form.get("path") as string;
        const item = ValidatePath(path);
        if (item === null) {
          return new Response("Item can't exist", { status: 404 });
        }
        switch (item.type) {
          case "text": {
            const text = form.get("content") as string;
            await Bun.write(
              `${DATA_DIR}/${path.slice("/public/".length)}`,
              text,
            );
            return Response.json({
              ...item,
              path,
              text,
            } satisfies ItemResponse);
          }
          case "image": {
            const file = form.get("content") as File;
            const webp = await sharp(await file.arrayBuffer())
              .autoOrient()
              .webp()
              .toBuffer();
            await Bun.write(
              `${DATA_DIR}/${path.slice("/public/".length)}`,
              webp,
            );
            return Response.json({
              ...item,
              path,
              type: "image",
            } satisfies ItemResponse);
          }
        }
      },
    },
  },
  development: { hmr: true, console: true },
  fetch: () => new Response("Not found", { status: 404 }),
  port: process.env.AD_7_PORT ?? 3124,
});
