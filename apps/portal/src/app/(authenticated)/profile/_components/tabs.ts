export function getProfileTabsInfo() {
	const basePath = '/profile';

	return {
		basePath,
		tabs: Object.keys(profileTabMapper).map((tab) => ({
			pathname: `${basePath}/${tab}`,
			title: profileTabMapper[tab as Exclude<ProfileTab, ''>],
		})),
	};
}

export function getProfileMappedTab({
	pathname,
	contactId,
}: { pathname: string; contactId: number }) {
	const basePath = '/profile';
	const tab =
		pathname === basePath
			? ''
			: (pathname?.replace(`${basePath}/`, '') as ProfileTab);

	return tab === '' ? null : profileTabMapper[tab];
}

export type ProfileTab =
	| ''
	| 'linked-accounts'
	| 'active-sessions'
	| 'security';

export const profileTabMapper: Record<Exclude<ProfileTab, ''>, string> = {
	'linked-accounts': 'Аккаунты',
	'active-sessions': 'Активные сессии',
	security: 'Безопасность',
};
