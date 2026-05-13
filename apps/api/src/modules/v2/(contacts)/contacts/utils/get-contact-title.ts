export function getContactTitle(fullName: string, clarification: string) {
	if (!clarification) {
		return fullName;
	}
	return [fullName, clarification].join(', ');
}
