import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

const VIRTUAL_ID = "virtual:site-images";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

/**
 * Exposes the list of files present in public/images, so <SiteImage> can render the photo when
 * it exists and the blueprint placeholder otherwise, without requesting missing files.
 * Dropping a file in public/images is enough: dev reloads, builds pick it up.
 */
export function siteImages(): Plugin {
  const root = path.resolve("public/images");
  const list = () =>
    existsSync(root)
      ? readdirSync(root, { recursive: true, withFileTypes: true })
          .filter((entry) => entry.isFile() && /\.(webp|avif|jpe?g|png)$/i.test(entry.name))
          .map((entry) => {
            const file = path.relative(root, path.join(entry.parentPath, entry.name));
            return `/images/${file.split(path.sep).join("/")}`;
          })
          .sort()
      : [];

  return {
    name: "setgb-site-images",
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
    load: (id) => (id === RESOLVED_ID ? `export default ${JSON.stringify(list())};` : undefined),
    configureServer(server) {
      server.watcher.add(root);
      const refresh = (file: string) => {
        if (!path.resolve(file).startsWith(root)) return;
        for (const environment of Object.values(server.environments)) {
          const module = environment.moduleGraph.getModuleById(RESOLVED_ID);
          if (module) environment.moduleGraph.invalidateModule(module);
        }
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
  };
}
