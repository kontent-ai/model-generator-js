import { runSnapshotTests, snapshotFixturePath } from "@kontent-ai/model-generator-shared/testing";
import { generateDeliveryModelsAsync } from "../../src/index.js";

// Generates models from a snapshot, so it runs without credentials
runSnapshotTests([
	{
		cliAction: "delivery-sdk",
		folder: "snapshot",
		getFilesAsync: async () =>
			await generateDeliveryModelsAsync({
				addTimestamp: false,
				createFiles: false,
				snapshotPath: snapshotFixturePath,
				moduleFileExtension: "js",
			}),
	},
]);
