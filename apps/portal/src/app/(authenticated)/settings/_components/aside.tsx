'use client';

import { AsideMenu } from '@/components/aside-menu';
import { routes } from '@/lib/routes';

export function SettingsAside() {
	return (
		<div>
			<AsideMenu
				links={[
					{ href: '/settings', label: 'Основные' },
					{ href: '/settings/documents', label: 'Документы' },
					{ href: '/settings/task-labels', label: 'Метки задач' },
					{ href: '/settings/project-labels', label: 'Метки проектов' },
					{
						href: '/settings/legal-entities',
						startsWith: '/settings/legal-entities',
						label: 'Реквизиты юр. лиц компании',
					},
					{
						href: '/settings/permissions',
						label: 'Доступы и разрешения',
						disabled: true,
					},
					{
						href: '/settings/unit-measures',
						startsWith: '/settings/unit-measures',
						label: 'Единицы измерения',
					},
					{
						href: routes.financeCategories,
						startsWith: routes.financeCategories,
						label: 'Статьи фин. учета',
					},
					{ href: '/settings/services', label: 'Сервисы' },
					{ href: '/settings/storage', label: 'Диск', disabled: true },
					{ href: '/settings/finances', label: 'Финансы', disabled: true },
					{ href: '/settings/api', label: 'API', disabled: true },
				]}
			/>
		</div>
	);
}
