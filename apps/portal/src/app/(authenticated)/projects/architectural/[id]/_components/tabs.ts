export function getArchitecturalProjectTabsInfo(
	architecturalProjectId: number,
) {
	const basePath = `/projects/architectural/${architecturalProjectId}`;

	return {
		basePath,
		tabs: Object.keys(architecturalProjectTabMapper).map((tab) => ({
			pathname: `${basePath}/${tab}`,
			title:
				architecturalProjectTabMapper[
					tab as Exclude<ArchitecturalProjectTab, ''>
				],
		})),
	};
}

export function getArchitecturalProjectMappedTab({
	pathname,
	architecturalProjectId,
}: { pathname: string; architecturalProjectId: number }) {
	const basePath = `/projects/architectural/${architecturalProjectId}`;
	const tab =
		pathname === basePath
			? ''
			: (pathname?.replace(`${basePath}/`, '') as ArchitecturalProjectTab);

	return tab === '' ? null : architecturalProjectTabMapper[tab];
}

export type ArchitecturalProjectTab =
	| ''
	| 'tasks'
	| 'activities'
	| 'storage'
	| 'members'
	| 'contract'
	| 'finances';

export const architecturalProjectTabMapper: Record<
	Exclude<ArchitecturalProjectTab, ''>,
	string
> = {
	tasks: 'Задачи',
	storage: 'Диск',
	activities: 'Лента активности',
	members: 'Команда',
	contract: 'Договор',
	finances: 'Финансы',
};
