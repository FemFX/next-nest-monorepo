import { diff as base } from './diff';
import type { Difference } from './types';

export function diff(
	// biome-ignore lint: reason
	obj: Record<string, any> | any[],
	// biome-ignore lint: reason
	newObj: Record<string, any> | any[],
): Difference[] {
	return base(obj, newObj);
}
