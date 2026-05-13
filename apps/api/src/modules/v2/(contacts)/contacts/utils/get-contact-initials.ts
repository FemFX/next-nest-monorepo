export function getContactInitials({
	name,
	surname,
	patronymic,
}: {
	name: string;
	surname: string;
	patronymic: string;
}) {
	const trimmedSurname = surname.trim() || null;
	const trimmedName = name.trim() || null;
	const trimmedPatronymic = patronymic.trim() || null;

	if (trimmedSurname && trimmedName && trimmedPatronymic) {
		return `${trimmedSurname} ${trimmedName.charAt(0)}. ${trimmedPatronymic.charAt(0)}.`;
	}

	// no patronymic
	if (trimmedSurname && trimmedName) {
		return `${trimmedSurname} ${trimmedName.charAt(0)}.`;
	}

	// no name
	if (trimmedSurname && trimmedPatronymic) {
		return `${trimmedSurname} ${trimmedPatronymic.charAt(0)}.`;
	}

	return (
		[trimmedSurname, trimmedName, trimmedPatronymic]
			.filter(Boolean)
			.join(' ') || ''
	);
}
