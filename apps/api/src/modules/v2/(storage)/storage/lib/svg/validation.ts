import xml2js from 'xml2js';

export async function validateSvg(
	buffer: Buffer,
	mimetype: string,
): Promise<boolean> {
	if (mimetype !== 'image/svg+xml') {
		return true;
	}

	const parser = new xml2js.Parser();

	try {
		const parsedSvg = await parser.parseStringPromise(buffer.toString());
		return !!parsedSvg;
	} catch {
		return false;
	}
}
