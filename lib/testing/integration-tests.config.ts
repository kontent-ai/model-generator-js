import type { GeneratedFile } from "../core/core.models.js";
import { getEnvironmentRequiredValue, loadMonorepoEnvFile } from "../dev/environment.utils.js";

loadMonorepoEnvFile();

export type SnapshotModelsTest = {
	readonly cliAction: string;
	readonly folder: string;
	readonly getFilesAsync: () => Promise<readonly GeneratedFile[]>;
};

/**
 * Read on access, so tests that need no credentials (such as those reading a snapshot) can import this module.
 */
export const integrationEnv = {
	get id(): string {
		return getEnvironmentRequiredValue("INTEGRATION_ENVIRONMENT_ID");
	},
	get apiKey(): string {
		return getEnvironmentRequiredValue("INTEGRATION_MANAGEMENT_API_KEY");
	},
} as const;
