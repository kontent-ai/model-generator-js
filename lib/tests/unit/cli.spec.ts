import { describe, expect, it } from "vitest";
import { defineCommand, parseCommandArgs, resolveCommand } from "../../cli/command.js";
import { commandOptions, contentModelSourceOptions } from "../../cli/command.options.js";
import { parseContentModelSource } from "../../cli/content-model-source.js";
import { ModelGeneratorError } from "../../core/model-generator.error.js";

describe("CLI - option parsing", () => {
	it("Should parse declared options into typed values", () => {
		const args = parseCommandArgs(
			[
				commandOptions.environmentId,
				commandOptions.deliveryApiKey,
				commandOptions.addTimestamp,
				commandOptions.generateTypes,
				commandOptions.contentTypes,
				commandOptions.moduleFileExtension,
				commandOptions.apiMode,
				commandOptions.entities,
			],
			{ environmentId: "x", addTimestamp: true, contentTypes: "a,b", entities: "languages,unknown,taxonomies", apiMode: "preview" },
		);

		expect(args).toStrictEqual({
			environmentId: "x",
			deliveryApiKey: undefined,
			addTimestamp: true,
			generateTypes: true,
			contentTypes: ["a", "b"],
			moduleFileExtension: "js",
			apiMode: "preview",
			entities: ["languages", "taxonomies"],
		});
	});

	it("Should parse boolean string values", () => {
		expect(parseCommandArgs([commandOptions.generateObjects], { generateObjects: "false" })).toStrictEqual({ generateObjects: false });
		expect(parseCommandArgs([commandOptions.disableComments], { disableComments: "TRUE" })).toStrictEqual({ disableComments: true });
	});

	it("Should fall back to defaults for invalid enum values", () => {
		expect(
			parseCommandArgs([commandOptions.moduleFileExtension, commandOptions.apiMode], { moduleFileExtension: "x", apiMode: "y" }),
		).toStrictEqual({
			moduleFileExtension: "js",
			apiMode: "default",
		});
	});

	it("Should throw 'missingArgument' when required option is missing", () => {
		expect(() => parseCommandArgs([commandOptions.environmentId], {})).toThrow(
			expect.objectContaining({ reason: "missingArgument", details: { argumentName: "environmentId" } }),
		);
	});
});

describe("CLI - command resolution", () => {
	const createCommand = (name: string | undefined) =>
		defineCommand({ name, description: "", examples: [], options: [commandOptions.environmentId], action: async () => {} });

	it("Should resolve command by name", () => {
		const commands = [createCommand("environment"), createCommand("items")];

		expect(resolveCommand(commands, "items")).toBe(commands[1]);
	});

	it("Should resolve default command when name does not match", () => {
		const commands = [createCommand(undefined)];

		expect(resolveCommand(commands, undefined)).toBe(commands[0]);
		expect(resolveCommand(commands, "other")).toBe(commands[0]);
	});

	it("Should throw 'unsupportedCommand' listing supported commands", () => {
		const resolve = () => resolveCommand([createCommand("environment"), createCommand("items")], "foo");

		expect(resolve).toThrow(ModelGeneratorError);
		expect(resolve).toThrow(
			expect.objectContaining({
				reason: "unsupportedCommand",
				details: { command: "foo", supportedCommands: ["environment", "items"] },
			}),
		);
	});

	it("Should pass parsed args to the action", async () => {
		const received: unknown[] = [];
		const command = defineCommand({
			name: "test",
			description: "",
			examples: [],
			options: [commandOptions.environmentId, commandOptions.addTimestamp],
			action: async (args) => {
				received.push(args);
				await Promise.resolve();
			},
		});

		await command.runAsync({ environmentId: "x" });

		expect(received).toStrictEqual([{ environmentId: "x", addTimestamp: false }]);
	});
});

describe("CLI - content model source", () => {
	const noArgs = { snapshotPath: undefined, environmentId: undefined, managementApiKey: undefined, managementBaseUrl: undefined };

	it("Should read the content model from a snapshot when 'snapshotPath' is set", () => {
		expect(parseContentModelSource({ ...noArgs, snapshotPath: "./snapshot" })).toStrictEqual({
			snapshotPath: "./snapshot",
			environmentId: undefined,
			managementApiKey: undefined,
			managementBaseUrl: undefined,
		});
	});

	it("Should fetch the content model from the Management API without 'snapshotPath'", () => {
		expect(parseContentModelSource({ ...noArgs, environmentId: "x", managementApiKey: "y", managementBaseUrl: "z" })).toStrictEqual({
			snapshotPath: undefined,
			environmentId: "x",
			managementApiKey: "y",
			managementBaseUrl: "z",
		});
	});

	it("Should treat an empty 'snapshotPath' as not set", () => {
		expect(parseContentModelSource({ ...noArgs, snapshotPath: "", environmentId: "x", managementApiKey: "y" })).toStrictEqual({
			snapshotPath: undefined,
			environmentId: "x",
			managementApiKey: "y",
			managementBaseUrl: undefined,
		});
	});

	it("Should throw 'invalidConfig' when 'snapshotPath' is combined with Management API options", () => {
		expect(() =>
			parseContentModelSource({ ...noArgs, snapshotPath: "./snapshot", environmentId: "x", managementBaseUrl: "z" }),
		).toThrow(
			expect.objectContaining({ reason: "invalidConfig", details: { conflictingArguments: ["environmentId", "managementBaseUrl"] } }),
		);
	});

	it("Should throw 'missingArgument' naming every missing Management API option", () => {
		expect(() => parseContentModelSource(noArgs)).toThrow(
			expect.objectContaining({ reason: "missingArgument", details: { missingArguments: ["environmentId", "managementApiKey"] } }),
		);
		expect(() => parseContentModelSource({ ...noArgs, environmentId: "x" })).toThrow(
			expect.objectContaining({ reason: "missingArgument", details: { missingArguments: ["managementApiKey"] } }),
		);
	});

	it("Should declare every source option as optional, so the CLI accepts either source", () => {
		expect(contentModelSourceOptions.map((option) => [option.name, option.isRequired])).toStrictEqual([
			["snapshotPath", false],
			["environmentId", false],
			["managementApiKey", false],
			["managementBaseUrl", false],
		]);
	});
});
