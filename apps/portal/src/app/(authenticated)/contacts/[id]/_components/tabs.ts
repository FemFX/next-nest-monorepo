export function getContactTabsInfo(contactId: number) {
	const basePath = `/contacts/${contactId}`;

	return {
		basePath,
		tabs: Object.keys(contactTabMapper).map((tab) => ({
			pathname: `${basePath}/${tab}`,
			title: contactTabMapper[tab as Exclude<ContactTab, ''>],
		})),
	};
}

export type ContactTab = '' | 'tasks' | 'notes';
// | 'audit-trails';

export const contactTabMapper: Record<Exclude<ContactTab, ''>, string> = {
	tasks: 'Задачи',
	notes: 'Заметки',
	// 'audit-trails': 'История',
};
