import Fuse, { IFuseOptions } from 'fuse.js';

export const fuseOptions = {
	keys: ['title'],
	isCaseSensitive: false,
	findAllMatches: true,
	includeMatches: false,
	includeScore: true,
	useExtendedSearch: false,
	threshold: 0.4,
	location: 0,
	// distance: 2,
	distance: 100,
	maxPatternLength: 32,
	minMatchCharLength: 1,
};

export function filterItems<T>(
	items: T[],
	query: string,
	options: IFuseOptions<T>,
): T[] {
	if (!query) return items;
	const fuse = new Fuse(items, options);
	return fuse.search(query).map((result) => result.item);
}
