import { join } from "node:path";
import AutoLoad, { AutoloadPluginOptions } from "@fastify/autoload";
import { FastifyPluginAsync, FastifyServerOptions } from "fastify";
import { build as esbuild } from "esbuild";

export interface AppOptions
  extends FastifyServerOptions,
    Partial<AutoloadPluginOptions> {}
// Pass --options via CLI arguments in command to enable these options.
const options: AppOptions = {};

const buildReactApp = async () => {
  console.log("Building React application...");

  // __dirname will be 'dist' at runtime, so go up to project root then to src/app
  const appDir = join(__dirname, "..", "src", "app");
  const buildDir = join(__dirname, "build");

  // Build server component (page.tsx)
  await esbuild({
    bundle: true,
    format: "esm",
    logLevel: "error",
    entryPoints: [join(appDir, "page.tsx")],
    outdir: buildDir,
  });

  // Build client bundle (_client.tsx)
  await esbuild({
    bundle: true,
    format: "esm",
    logLevel: "error",
    entryPoints: [join(appDir, "_client.tsx")],
    outdir: buildDir,
    platform: "browser",
  });
};

const app: FastifyPluginAsync<AppOptions> = async (
  fastify,
  opts
): Promise<void> => {
  // Place here your custom code!

  await buildReactApp();

  // Do not touch the following lines

  // This loads all plugins defined in plugins
  // those should be support plugins that are reused
  // through your application
  // eslint-disable-next-line no-void
  void fastify.register(AutoLoad, {
    dir: join(__dirname, "plugins"),
    options: opts,
  });

  // This loads all plugins defined in routes
  // define your routes in one of these
  // eslint-disable-next-line no-void
  void fastify.register(AutoLoad, {
    dir: join(__dirname, "routes"),
    options: opts,
  });
};

export default app;
export { app, options };
