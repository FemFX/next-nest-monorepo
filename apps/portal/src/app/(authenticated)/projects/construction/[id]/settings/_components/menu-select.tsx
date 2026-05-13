'use client';

import { routes } from '@/lib/routes';
import { Select } from '@gravity-ui/uikit';
import { usePathname, useRouter } from 'next/navigation';

export const MenuSelect = ({ projectId }: { projectId: number }) => {
	const router = useRouter();
	const pathname = usePathname();

	const menuItems = [
		{
			href: routes.constructionProjectSettings(projectId),
			label: 'Проект',
		},
		{
			href: routes.constructionProjectSettingsMembers(projectId),
			label: 'Участники',
		},
		{
			href: routes.constructionProjectSettingsContacts(projectId),
			label: 'Контакты',
		},
		{
			href: routes.constructionProjectSettingsDocumentation(projectId),
			label: 'Проектная документация',
		},
	];

	const activeItem = menuItems.find((item) => pathname === item.href);

	return (
		<div className="sm:hidden">
			<Select
				multiple={false}
				options={menuItems.map((item) => ({
					value: item.href,
					content: item.label,
				}))}
				value={activeItem?.href ? [activeItem.href] : undefined}
				onUpdate={(value) => router.push(value[0])}
				placeholder="Выберите раздел"
			/>
		</div>
	);
};
