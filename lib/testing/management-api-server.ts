import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createServer, type IncomingHttpHeaders } from "node:http";
import { join } from "node:path";
import * as z from "@zod/mini";
import { match, P } from "ts-pattern";
import { managementApiFixturePath } from "./fixtures.js";

export type ManagementApiServer = {
	/**
	 * Pass as `managementBaseUrl`.
	 */
	readonly baseUrl: string;
	readonly environmentId: string;
	readonly closeAsync: () => Promise<void>;
};

const pageSize = 2;

const environmentSchema = z.looseObject({ id: z.string() });

/**
 * Serves recorded Management API responses over HTTP on a local port, so the live source runs as it does against the API.
 * Entities are served in reverse file order and paged kinds in pages of two, so tests also cover paging and sorting.
 */
export async function startManagementApiServerAsync(fixturePath: string = managementApiFixturePath): Promise<ManagementApiServer> {
	const environment = environmentSchema.parse(readJson(join(fixturePath, "environment.json")));

	const server = createServer((request, response) => {
		const data = getResponseData(fixturePath, request.url ?? "/", request.headers);

		response.writeHead(data === undefined ? 404 : 200, { "content-type": "application/json" });
		response.end(JSON.stringify(data ?? { message: `Unexpected request '${request.url ?? ""}'` }));
	});

	await new Promise<void>((resolve) => {
		server.listen(0, "127.0.0.1", resolve);
	});

	const address = server.address();

	if (address === null || typeof address === "string") {
		throw new Error("The Management API server has no port");
	}

	return {
		baseUrl: `http://127.0.0.1:${address.port}/v2`,
		environmentId: environment.id,
		closeAsync: async () =>
			await new Promise<void>((resolve, reject) => {
				server.close((error) => (error ? reject(error) : resolve()));
			}),
	};
}

function getResponseData(fixturePath: string, url: string, headers: IncomingHttpHeaders): unknown {
	const path = new URL(url, "http://localhost").pathname;

	const readKind = (kind: string): readonly unknown[] => {
		const kindPath = join(fixturePath, kind);
		return existsSync(kindPath)
			? readdirSync(kindPath)
					.filter((fileName) => fileName.endsWith(".json"))
					.toSorted()
					.toReversed()
					.map((fileName) => readJson(join(kindPath, fileName)))
			: [];
	};

	const getPage = (kind: string): unknown => {
		const start = Number.parseInt(getContinuationToken(headers) ?? "0", 10);
		const entities = readKind(kind);
		const next = start + pageSize;

		return {
			[kind]: entities.slice(start, next),
			pagination: { continuation_token: next < entities.length ? next.toString() : null, next_page: null },
		};
	};

	return match(path.split("/").at(-1))
		.with(P.union("types", "snippets", "taxonomies", "languages"), getPage)
		.with("collections", () => ({ collections: readKind("collections"), last_modified: "2026-01-01T00:00:00.000Z" }))
		.with("workflows", () => readKind("workflows"))
		.when(
			() => /^\/v2\/projects\/[^/]+$/.test(path),
			() => readJson(join(fixturePath, "environment.json")),
		)
		.otherwise(() => undefined);
}

/**
 * The SDK adds a continuation header for every page without removing the previous ones, so the last one counts.
 */
function getContinuationToken(headers: IncomingHttpHeaders): string | undefined {
	const header = headers["x-continuation"];
	const values = (Array.isArray(header) ? header : [header ?? ""]).flatMap((value) => value.split(","));

	return values
		.map((value) => value.trim())
		.filter((value) => value.length > 0)
		.at(-1);
}

function readJson(filePath: string): unknown {
	return JSON.parse(readFileSync(filePath, "utf8"));
}
