import type { FastifyReply, FastifyRequest } from "fastify";
import { errorHandler } from "../../../utils/error-handler.js";
import type { CreatePostUseCase } from "../usecase/create-post.usecase.js";

export class CreatePostController {
  constructor(private createPostUseCase: CreatePostUseCase) {}
  async handle(request: FastifyRequest, reply: FastifyReply) {
    try {
      await this.createPostUseCase.execute();
      return {
        statusCode: 201,
        message: "Post criado com sucesso",
      }
    } catch (error) {
      errorHandler(error, request, reply);
    }
  }
}
