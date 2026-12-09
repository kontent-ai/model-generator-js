import { runSnapshotParityTests } from "@kontent-ai/model-generator-shared/testing";
import { generateMigrationModelsAsync } from "../../src/index.js";

// Generates the same environment from its recorded Management API responses and from its snapshot
runSnapshotParityTests({
	name: "migration-toolkit",
	generateAsync: async (source) =>
		await generateMigrationModelsAsync({
			...source,
			addTimestamp: false,
			createFiles: false,
			moduleFileExtension: "js",
		}),
});
