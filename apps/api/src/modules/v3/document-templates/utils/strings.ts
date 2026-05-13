export function prepareString(value: string | null | undefined): string | null {
	if (!value) {
		return null;
	}
	const result = value.trim();
	if (result.length === 0) {
		return null;
	}
	return result;
}
