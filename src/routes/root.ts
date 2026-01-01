import { FastifyPluginAsync } from "fastify";
import { createElement, ComponentType } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { join } from "node:path";
import { readFileSync } from "node:fs";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  // Serve static build files
  fastify.get("/build/*", async function (request, reply) {
    const filePath = request.url.replace("/build/", "");
    const buildDir = join(__dirname, "..", "build");
    const fullPath = join(buildDir, filePath);

    try {
      const file = readFileSync(fullPath);
      const ext = filePath.split(".").pop();

      if (ext === "js") {
        reply.type("application/javascript; charset=utf-8");
      } else if (ext === "map") {
        reply.type("application/json; charset=utf-8");
      } else {
        reply.type("text/plain; charset=utf-8");
      }

      return file;
    } catch (error) {
      reply.code(404);
      return { error: "File not found" };
    }
  });

  fastify.get("/", async function (request, reply) {
    // @ts-expect-error - Build file doesn't have type declarations
    const Page = (await import("../../dist/build/page.js")) as {
      default: ComponentType;
    };

    let didError = false;

    // Create the full HTML structure with the Page component inside using createElement
    const App = () => {
      return createElement(
        "html",
        { lang: "en" },
        createElement(
          "head",
          null,
          createElement("meta", { charSet: "UTF-8" }),
          createElement("meta", {
            name: "viewport",
            content: "width=device-width, initial-scale=1.0",
          }),
          createElement("title", null, "Testing from fastify"),
          createElement("script", {
            src: "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4",
            type: "text/javascript",
          })
        ),
        createElement(
          "body",
          null,
          createElement("div", { id: "root" }, createElement(Page.default))
        )
      );
    };

    const { pipe, abort } = renderToPipeableStream(createElement(App), {
      bootstrapScripts: ["/build/_client.js"],
      onShellReady() {
        // The shell is ready, start streaming
        reply.statusCode = didError ? 500 : 200;
        reply.type("text/html; charset=utf-8");
        pipe(reply.raw);
      },
      onShellError(error) {
        // Error rendering the shell
        reply.statusCode = 500;
        reply.type("text/html; charset=utf-8");
        reply.send(
          "<!DOCTYPE html><html><body><h1>Something went wrong</h1></body></html>"
        );
      },
      onError(error) {
        didError = true;
        console.error(error);
      },
    });

    // Abort rendering after 10 seconds (optional)
    setTimeout(() => {
      abort();
    }, 10000);
  });

  fastify.get("/rsc", async function (request, reply) {
    // @ts-expect-error - Build file doesn't have type declarations
    const Page = (await import("../../dist/build/page.js")) as {
      default: ComponentType;
    };

    let didError = false;

    // Create the full HTML structure with the Page component inside using createElement
    const App = () => {
      return createElement(
        "html",
        { lang: "en" },
        createElement(
          "head",
          null,
          createElement("meta", { charSet: "UTF-8" }),
          createElement("meta", {
            name: "viewport",
            content: "width=device-width, initial-scale=1.0",
          }),
          createElement("title", null, "Testing from fastify"),
          createElement("script", {
            src: "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4",
            type: "text/javascript",
          })
        ),
        createElement(
          "body",
          null,
          createElement("div", { id: "root" }, createElement(Page.default))
        )
      );
    };

    const { pipe, abort } = renderToPipeableStream(createElement(App), {
      bootstrapScripts: ["/build/_client.js"],
      onShellReady() {
        reply.statusCode = didError ? 500 : 200;
        reply.type("text/html; charset=utf-8");
        pipe(reply.raw);
      },
      onShellError(error) {
        reply.statusCode = 500;
        reply.type("text/html; charset=utf-8");
        reply.send(
          "<!DOCTYPE html><html><body><h1>Something went wrong</h1></body></html>"
        );
      },
      onError(error) {
        didError = true;
        console.error(error);
      },
    });

    setTimeout(() => {
      abort();
    }, 10000);
  });
};

export default root;
