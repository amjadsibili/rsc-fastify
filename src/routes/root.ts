import { FastifyPluginAsync } from "fastify";
import { createElement, ComponentType } from "react";
import { renderToReadableStream } from "react-dom/server";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", async function (request, reply) {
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
