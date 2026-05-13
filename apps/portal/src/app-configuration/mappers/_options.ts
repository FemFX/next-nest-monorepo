export function getOptions<T extends string | number>(
	options: T[],
	mapper: Record<T, string>,
) {
	return options.map((e) => ({ value: e.toString(), content: mapper[e] }));
}
