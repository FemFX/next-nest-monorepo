import { ProjectStatus, Role, SessionUserEntity } from '@manage-easy/sdk/types';

export function getProjectTabsInfo(
	projectId: number,
	user: SessionUserEntity,
	status?: ProjectStatus,
) {
	const basePath = `/projects/construction/${projectId}`;

	const hasTabAccess = (tab: ProjectTab): boolean => {
		if (
			user.role === 'Owner' ||
			user.role === 'Admin' ||
			user.role === 'Director'
		) {
			return true;
		}

		if (tab === 'tasks' || tab === 'storage' || tab === 'specification') {
			return true;
		}

		return roleAccessMap[user.role].includes(tab);
	};

	const availableTabs = Object.keys(projectTabMapper)
		.filter((key) => {
			const tab = key as ProjectTab;
			if (status === ProjectStatus.Draft) {
				if (tab === 'construction' || tab === 'supply') {
					return false;
				}
			}
			return true;
		})
		.map((tab) => ({
			pathname: `${basePath}/${tab}`,
			title: projectTabMapper[tab as Exclude<ProjectTab, ''>],
		}))
		.filter((tab) =>
			hasTabAccess(tab.pathname.replace(`${basePath}/`, '') as ProjectTab),
		);

	return {
		basePath,
		tabs: availableTabs,
	};
}

export function getProjectMappedTab({
	pathname,
	projectId,
}: { pathname: string; projectId: number }) {
	const basePath = `/projects/construction/${projectId}`;
	const tab =
		pathname === basePath
			? ''
			: (pathname?.replace(`${basePath}/`, '') as ProjectTab);

	return tab === '' ? null : projectTabMapper[tab];
}

export type ProjectTab =
	| ''
	| 'design'
	| 'estimate'
	| 'construction'
	| 'supply'
	| 'tasks'
	| 'finances'
	| 'activities'
	// | 'analytics'
	| 'documents'
	| 'storage'
	| 'work-schedule'
	| 'specification'
	| 'settings';

export const projectTabMapper: Record<Exclude<ProjectTab, ''>, string> = {
	tasks: 'Задачи',
	construction: 'Ход стройки',
	'work-schedule': 'ГПР',
	estimate: 'Прямые затраты',
	supply: 'Снабжение',
	finances: 'Финансы',
	storage: 'Диск',
	design: 'Проектирование',
	specification: 'ТЗ',
	documents: 'Документы',
	activities: 'Лента',
	// analytics: 'Аналитика',
	settings: 'Настройки',
};

const roleAccessMap: Record<
	Exclude<Role, 'Director' | 'Admin' | 'Owner'>,
	Exclude<ProjectTab, 'tasks' | 'storage' | 'specification'>[]
> = {
	Manager: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'design',
		'documents',
		'activities',
		'settings',
	],
	Engineer: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'documents',
		'activities',
	],
	Foreman: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'documents',
		'activities',
	],
	Accountant: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'finances',
		'documents',
		'activities',
	],
	Architect: ['estimate', 'design', 'documents', 'activities'],
	Estimator: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'documents',
		'activities',
	],
	Supplier: [
		'construction',
		'work-schedule',
		'estimate',
		'supply',
		'documents',
		'activities',
	],
};
