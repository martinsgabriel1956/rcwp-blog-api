import type { FastifySchemaCompiler } from "fastify";
import type { ZodJSONSchema, ZodSafeParseError, ZodType } from "zod/v4";
import { BadRequestError } from "./errors.js";

function mappedErrors<T>(schema: ZodSafeParseError<T>) {
	return schema.error.issues.map((error) => ({
		message: error.message,
		path: error.path.map(String),
	}));
}

export const customValidatorCompiler: FastifySchemaCompiler<ZodJSONSchema> = ({
	schema,
}) => {
	return (data) => {
		if (schema && typeof (schema as ZodType).safeParse === "function") {
			const result = (schema as ZodType).safeParse(data);

			if (result.success) {
				return { value: result.data };
			}

			const transformedErrors = mappedErrors(result);
			const customError = Object.assign(
				new BadRequestError("Validation failed"),
				{
					validation: transformedErrors,
					statusCode: 400,
					code: "FST_ERR_VALIDATION",
				},
			);

			return { error: customError };
		}

		return { value: data };
	};
};
