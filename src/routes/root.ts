import { FastifyPluginAsync } from "fastify";
import { createElement, ComponentType } from "react";
import { renderToPipeableStream } from "react-dom/server";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", async function (request, reply) {
    // @ts-expect-error - Build file doesn't have type declarations
    const Page = (await import("../../dist/build/page.js")) as {
      default: ComponentType;
    };

    // Set headers for HTML response
    reply.type("text/html; charset=utf-8");
    reply.header("X-Content-Type-Options", "nosniff");

    // renderToPipeableStream is synchronous - it returns immediately
    // The pipe method streams the React output to a writable stream
    const { pipe, abort } = renderToPipeableStream(createElement(Page.default));

    // Pipe the React stream to Fastify's response
    // reply.raw is the underlying Node.js HTTP response stream
    pipe(reply.raw);

    // Handle client disconnect - abort the React render if client disconnects
    request.raw.on("close", () => {
      if (!reply.raw.writableEnded) {
        abort();
      }
    });
  });
};

export default root;
