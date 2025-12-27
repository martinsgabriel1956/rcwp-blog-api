import { env } from "@/config/env.js";
import { buildServer } from "./app.js";

async function startServer() {
	const server = await buildServer();
	await server.listen({ port: env.API_PORT });
	console.log(`Server listening on port ${env.API_PORT}`);
}

export async function main() {
	try {
		await startServer();
	} catch (error) {
		console.log({ error });
		process.exit(1);
	}
}

main();
