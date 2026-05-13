export function getContactFullName(contact: {
	name: string;
	surname: string;
	patronymic: string;
}) {
	return [
		contact.surname.trim(),
		contact.name.trim(),
		contact.patronymic.trim(),
	]
		.filter(Boolean)
		.join(' ');
}
