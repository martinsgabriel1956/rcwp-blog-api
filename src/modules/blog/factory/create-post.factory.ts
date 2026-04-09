import { CreatePostController } from "../controller/create-post.controller.js";
import { CreatePostUseCase } from "../usecase/create-post.usecase.js";

export function makeCreatePostController() {
  const createPostUseCase = new CreatePostUseCase();
  const createPostController = new CreatePostController(createPostUseCase);
  return createPostController;
}
