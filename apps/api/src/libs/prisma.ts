export function connectOrDisconnect<T extends number | string>(
	entityId?: T | null,
) {
	if (entityId === undefined) {
		return undefined;
	}

	if (entityId === null) {
		return { disconnect: true };
	}

	return { connect: { id: entityId } };
}

export function connect<T extends number | string>(
	entityId: T,
): { connect: { id: T } };
export function connect<T extends number | string>(
	entityId?: T | null,
): { connect: { id: T } } | undefined;
export function connect<T extends number | string>(entityId?: T | null) {
	if (entityId === undefined || entityId === null) {
		return undefined;
	}

	return { connect: { id: entityId } };
}

export function createMany<T>(data: T[]): { createMany: { data: T[] } };
export function createMany<T>(
	data?: T[] | null | undefined,
): { createMany: { data: T[] } } | undefined;
export function createMany<T>(data?: T[] | null | undefined) {
	if (data && data.length > 0) {
		return { createMany: { data } };
	}
	return undefined;
}
