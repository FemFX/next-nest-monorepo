export async function checkFileForViruses(
	buffer: Buffer,
): Promise<{ isInfected: true; infectedBy: string } | { isInfected: false }> {
	const isInfected = false;
	// TODO
	return { isInfected };
}
