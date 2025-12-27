export class BadRequestError extends Error {
	constructor(message = "Dados Inválidos") {
		super(message);
		this.name = "BadRequestError";
	}
}

export class UnauthorizedError extends Error {
	constructor(message = "Não Autorizado") {
		super(message);
		this.name = "UnauthorizedError";
	}
}

export class ForbiddenError extends Error {
	constructor(message = "Acesso Negado") {
		super(message);
		this.name = "ForbiddenError";
	}
}

export class NotFoundError extends Error {
	constructor(message = "Recurso não encontrado") {
		super(message);
		this.name = "NotFoundError";
	}
}

export class ConflictError extends Error {
	constructor(message = "Recurso já existe") {
		super(message);
		this.name = "ConflictError";
	}
}

export class TooManyRequestsError extends Error {
  constructor(message = "Muitas requisições") {
    super(message);
    this.name = "TooManyRequestsError";
  }
}

export class InternalServerError extends Error {
	constructor(message = "Erro interno do servidor") {
		super(message);
		this.name = "InternalServerError";
	}
}

export class UnprocessableEntityError extends Error {
	constructor(message = "Entidade não processável") {
		super(message);
		this.name = "UnprocessableEntityError";
	}
}
