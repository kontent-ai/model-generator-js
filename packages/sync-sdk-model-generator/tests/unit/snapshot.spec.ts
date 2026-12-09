import { runSnapshotTests, snapshotFixturePath } from "@kontent-ai/model-generator-shared/testing";
import { generateSyncModelsAsync } from "../../src/index.js";

// Generates models from a snapshot, so it runs without credentials
runSnapshotTests([
	{
		cliAction: "sync-sdk",
		folder: "snapshot",
		getFilesAsync: async () =>
			await generateSyncModelsAsync({
				addTimestamp: false,
				createFiles: false,
				snapshotPath: snapshotFixturePath,
				moduleFileExtension: "js",
			}),
	},
]);
