import type { Difference } from './types';

const cyclesFix = true;

const richTypes = { Date: true, RegExp: true, String: true, Number: true };

export function diff(
	// biome-ignore lint: reason
	obj: Record<string, any> | any[],
	// biome-ignore lint: reason
	newObj: Record<string, any> | any[],
	// biome-ignore lint: reason
	_stack: Record<string, any>[] = [],
): Difference[] {
	const diffs: Difference[] = [];

	if (isMap(obj) && isMap(newObj)) {
		const objEntries = Array.from(obj.entries());
		const newObjEntries = Array.from(newObj.entries());
		return diff(objEntries, newObjEntries, _stack);
	}

	if (isSet(obj) && isSet(newObj)) {
		const objValues = Array.from(obj.values());
		const newObjValues = Array.from(newObj.values());
		return diff(objValues, newObjValues, _stack);
	}

	const isObjArray = Array.isArray(obj);

	for (const key in obj) {
		const objKey = obj[key as keyof typeof obj];
		const path = isObjArray ? +key : key;
		if (!(key in newObj)) {
			diffs.push({
				type: 'REMOVE',
				path: [path],
				oldValue: obj[key as keyof typeof obj],
			});
			continue;
		}
		const newObjKey = newObj[key as keyof typeof newObj];
		const areCompatibleObjects =
			typeof objKey === 'object' &&
			typeof newObjKey === 'object' &&
			Array.isArray(objKey) === Array.isArray(newObjKey);
		if (
			objKey &&
			newObjKey &&
			areCompatibleObjects &&
			// @ts-expect-error
			!richTypes[Object.getPrototypeOf(objKey)?.constructor?.name] &&
			(!cyclesFix || !_stack.includes(objKey))
		) {
			const nestedDiffs = diff(
				objKey,
				newObjKey,
				cyclesFix ? _stack.concat([objKey]) : [],
			);
			diffs.push(
				...nestedDiffs.map((difference) => {
					difference.path.unshift(path);
					return difference;
				}),
			);
		} else if (
			objKey !== newObjKey &&
			!(Number.isNaN(objKey) && Number.isNaN(newObjKey)) &&
			!(
				areCompatibleObjects &&
				(Number.isNaN(objKey)
					? `${objKey}` === `${newObjKey}`
					: +objKey === +newObjKey)
			)
		) {
			diffs.push({
				path: [path],
				type: 'CHANGE',
				value: newObjKey,
				oldValue: objKey,
			});
		}
	}

	const isNewObjArray = Array.isArray(newObj);

	for (const key in newObj) {
		if (!(key in obj)) {
			diffs.push({
				type: 'CREATE',
				path: [isNewObjArray ? +key : key],
				value: newObj[key as keyof typeof newObj],
			});
		}
	}

	return diffs;
}

// biome-ignore lint: reason
function isMap(val: any): val is Map<any, any> {
	return val instanceof Map;
}

// biome-ignore lint: reason
function isSet(val: any): val is Set<any> {
	return val instanceof Set;
}
