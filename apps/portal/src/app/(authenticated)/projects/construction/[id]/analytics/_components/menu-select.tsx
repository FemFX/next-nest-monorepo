'use client';

import { routes } from '@/lib/routes';
import { Select } from '@gravity-ui/uikit';
import { usePathname, useRouter } from 'next/navigation';

export const MenuSelect = ({ projectId }: { projectId: number }) => {
	const router = useRouter();
	const pathname = usePathname();

	const menuItems = [
		{
			label: 'Обзор',
			href: routes.constructionProjectAnalytics(projectId),
		},
		{
			label: 'Работы',
			href: routes.constructionProjectAnalyticsWorks(projectId),
		},
		{
			label: 'Ресурсы',
			href: routes.constructionProjectAnalyticsResources(projectId),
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
