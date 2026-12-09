import { runSnapshotParityTests } from "@kontent-ai/model-generator-shared/testing";
import { generateSyncModelsAsync } from "../../src/index.js";

// Generates the same environment from its recorded Management API responses and from its snapshot
runSnapshotParityTests({
	name: "sync-sdk",
	generateAsync: async (source) =>
		await generateSyncModelsAsync({
			...source,
			addTimestamp: false,
			createFiles: false,
			moduleFileExtension: "js",
		}),
});
