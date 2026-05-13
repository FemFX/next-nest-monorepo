export async function checkSvgForMaliciousContent(
	buffer: Buffer,
	mimetype: string,
): Promise<
	| {
			success: true;
	  }
	| {
			success: false;
			tag: string;
	  }
> {
	if (mimetype !== 'image/svg+xml') {
		return { success: true };
	}

	const content = buffer.toString();

	if (/<script.*?>.*?<\/script>/gi.test(content)) {
		return {
			success: false,
			tag: '<script>',
		};
	}
	if (/<iframe.*?>.*?<\/iframe>/gi.test(content)) {
		return {
			success: false,
			tag: '<iframe>',
		};
	}
	if (/javascript:/gi.test(content)) {
		return {
			success: false,
			tag: '<javascript>',
		};
	}
	if (/onload=/gi.test(content)) {
		return {
			success: false,
			tag: '<onload>',
		};
	}

	return {
		success: true,
	};
}
