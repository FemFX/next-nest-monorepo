// biome-ignore lint: reason
export function recursiveRemoveNull(obj: any): any {
	if (emptyArray.includes(obj)) return;

	if (Array.isArray(obj))
		return obj
			.map((v) => (v && typeof v === 'object' ? recursiveRemoveNull(v) : v))
			.filter((v) => !emptyArray.includes(v));

	return Object.entries(obj).length
		? Object.entries(obj)
				.map(([k, v]) => [
					k,
					v && typeof v === 'object' ? recursiveRemoveNull(v) : v,
				])
				.reduce(
					// biome-ignore lint: reason
					(a, [k, v]) => (emptyArray.includes(v) ? a : { ...a, [k]: v }),
					{},
				)
		: obj;
}

const emptyArray = [undefined, null, Number.NaN, ''];
