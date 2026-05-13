export function serialize(value: unknown): string {
	if (typeof value === 'number' || typeof value === 'boolean') {
		return value.toString();
	}

	if (typeof value === 'string') {
		return escapeHtml(value);
	}

	if (Array.isArray(value)) {
		return value.map(serialize).join(', ');
	}

	if (value instanceof Date) {
		return value.toISOString();
	}

	if (value === null || value === undefined) {
		return '-';
	}

	if (typeof value === 'object') {
		const objValue = value as Record<string, unknown>;
		const serializedObj: Record<string, unknown> = {};

		for (const [key, val] of Object.entries(objValue)) {
			serializedObj[key] = serialize(val);
		}

		return JSON.stringify(serializedObj);
	}

	return value.toString();
}

const escapeHtml = (unsafe: string): string => {
	const escapeMap: { [key: string]: string } = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#x27;',
		'/': '&#x2F;',
	};

	return unsafe.replace(/[&<>"'/]/g, (match) => escapeMap[match]);
};
