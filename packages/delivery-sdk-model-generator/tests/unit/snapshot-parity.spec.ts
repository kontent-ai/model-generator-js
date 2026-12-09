import { runSnapshotParityTests } from "@kontent-ai/model-generator-shared/testing";
import { generateDeliveryModelsAsync } from "../../src/index.js";

// Generates the same environment from its recorded Management API responses and from its snapshot
runSnapshotParityTests({
	name: "delivery-sdk",
	generateAsync: async (source) =>
		await generateDeliveryModelsAsync({
			...source,
			addTimestamp: false,
			createFiles: false,
			moduleFileExtension: "js",
		}),
});
