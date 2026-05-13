import { data } from './data';

export function codeToRegion(code: string, regionCode: string) {
	const regions = data[code];
	if (regions) return regions[regionCode];
	return undefined;
}
