export function invertHex(hex: string): string {
	const hexColor = hex.replace('#', '');
	const invertedColor = (Number.parseInt(hexColor, 16) ^ 0xffffff)
		.toString(16)
		.padStart(6, '0');
	return `#${invertedColor}`;
}
