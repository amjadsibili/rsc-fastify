import { FastifyPluginAsync } from "fastify";
import { createElement, ComponentType } from "react";
import { renderToReadableStream } from "react-dom/server";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", async function (request, reply) {
    const baseHTML = `<!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8" />
                            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                            <title>Testing from fastify</title>
                            </head>
                        <body>
                            <div id="root"></div>
                            <script type="module" src="/build/_client.js"></script>
                        </body>
    `;

    reply.type("text/html; charset=utf-8");
    return baseHTML;
  });

  fastify.get("/rsc", async function (request, reply) {
    // @ts-expect-error - Build file doesn't have type declarations
    const Page = (await import("../../dist/build/page.js")) as {
      default: ComponentType;
    };
    const stream = await renderToReadableStream(createElement(Page.default));
    reply.type("text/html; charset=utf-8");
    return stream;
  });
};

export default root;
