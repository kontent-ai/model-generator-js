import { runSnapshotTests, snapshotFixturePath } from "@kontent-ai/model-generator-shared/testing";
import { generateMigrationModelsAsync } from "../../src/index.js";

// Generates models from a snapshot, so it runs without credentials
runSnapshotTests([
	{
		cliAction: "migration-toolkit",
		folder: "snapshot",
		getFilesAsync: async () =>
			await generateMigrationModelsAsync({
				addTimestamp: false,
				createFiles: false,
				snapshotPath: snapshotFixturePath,
				moduleFileExtension: "js",
			}),
	},
]);
