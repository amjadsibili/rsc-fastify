import { FastifyPluginAsync } from "fastify";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const root: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get("/", async function (request, reply) {
    const Page = await import("../../dist/build/page.js");
    const appHtml = renderToString(createElement(Page.default));

    return reply.type("text/html").send(appHtml);
  });
};

export default root;
