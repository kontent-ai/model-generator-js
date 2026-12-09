import type { SharedContracts } from "@kontent-ai/management-sdk";

type ReferencedEntity = {
	readonly id: string;
	readonly codename: string;
};

/**
 * Finds the entity a reference points to. A reference from the Management API holds an id, and one from a snapshot holds
 * a codename (a snapshot has no ids). The codename is used when the reference has one.
 */
export function findByReference<T extends ReferencedEntity>(
	entities: readonly T[],
	reference: Readonly<SharedContracts.IReferenceObjectContract>,
): T | undefined {
	return entities.find((entity) => isReferenceTo(reference, entity));
}

export function isReferenceTo(reference: Readonly<SharedContracts.IReferenceObjectContract>, entity: ReferencedEntity): boolean {
	if (reference.codename !== undefined) {
		return reference.codename === entity.codename;
	}

	return reference.id !== undefined && reference.id === entity.id;
}

/**
 * Describes a reference for messages: by codename when it has one, by id otherwise.
 */
export function describeReference(reference: Readonly<SharedContracts.IReferenceObjectContract>): string {
	if (reference.codename !== undefined) {
		return `codename '${reference.codename}'`;
	}

	return `id '${reference.id ?? ""}'`;
}
