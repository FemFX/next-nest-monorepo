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
			href: routes.constructionProjectConstruction(projectId),
		},
		{
			label: 'Отчёты с объекта',
			href: routes.constructionProjectReports(projectId),
		},
		{
			label: 'Отклонения',
			href: routes.constructionProjectProblems(projectId),
		},
		{
			label: 'Фото и видео',
			href: routes.constructionProjectMediaFiles(projectId),
		},
		// {
		// 	label: 'Открытые работы',
		// 	href: `/projects/construction/${projectId}/construction/work-requests`,
		// },
		// {
		// 	label: 'Исполнители работ',
		// 	href: `/projects/construction/${projectId}/construction/work-acts`,
		// },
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
