import chroma from 'chroma-js';

export const hexRegexp = /^#[a-fA-F0-9]{6}$/;
export const rgbRegexp = /^rgb\((\d{1,3}, ?){2}(\d{1,3})\)$/;
export const rgbaRegexp = /^rgba\((\d{1,3}, ?){3}((0(,|\.)[0-9]{1,2})|1)\)$/;

const numberRegexp = /\b\d+\b/g;

export const parseRgbStringToHex = (rgbString: string) => {
	let hexColor = '#';
	const matches = rgbString.match(new RegExp(numberRegexp, 'g'));

	if (matches) {
		for (const val of matches) {
			const hex = Number(val).toString(16);
			hexColor += hex.length === 1 ? `0${hex}` : hex;
		}
	}

	return hexColor;
};

export const isValidColor = (textColor: string) => {
	try {
		chroma(textColor);
		return true;
	} catch (_err) {
		return false;
	}
};

export const getValidColor = (textColor: string) => {
	const testColor = textColor.replaceAll(' ', '');

	if (
		!testColor ||
		new RegExp(hexRegexp, 'g').test(testColor) ||
		new RegExp(rgbaRegexp, 'g').test(testColor)
	) {
		return textColor;
	}

	if (new RegExp(rgbRegexp, 'g').test(testColor)) {
		return chroma(testColor).hex();
	}

	return undefined;
};
import bemBlock from 'bem-cn-lite';

export type CnBlock = ReturnType<typeof bemBlock>;

export type CnMods = Record<string, string | boolean | undefined>;

export const NAMESPACE = 'gravity-ui-landing-';

export function block(name: string): CnBlock {
	return bemBlock(`${NAMESPACE}${name}`);
}
