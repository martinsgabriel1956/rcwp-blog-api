import type { FastifyInstance } from "fastify";

export async function publicRoutes(app: FastifyInstance) {
  app.get("/health", (_, reply) => {
    reply.status(200).send({
      status: "OK",
      message: "API is running",
    });
  });

  app.post("/auth/login", () => {})
  app.get("/posts", () => {})
  app.get("/posts/:id", () => {})
}

export async function privateRoutes(app: FastifyInstance) {
  app.post("/posts", () => {})
  app.put("/posts/:id", () => {})
  app.delete("/posts/:id", async (request, reply) => {})
}
