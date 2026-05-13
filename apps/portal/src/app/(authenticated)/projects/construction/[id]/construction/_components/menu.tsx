'use client';
import { MenuItem } from '@/components/layout/menu/menu-item';
import { routes } from '@/lib/routes';
import { usePathname } from 'next/navigation';

export const Menu = ({ projectId }: { projectId: number }) => {
	const pathname = usePathname();
	return (
		<div className="hidden w-[210px] flex-none flex-col border-r border-black/10 bg-white py-[8px] sm:flex">
			<MenuItem
				href={routes.constructionProjectConstruction(projectId)}
				label="Обзор"
				active={pathname === `/projects/construction/${projectId}/construction`}
			/>
			<MenuItem
				href={routes.constructionProjectReports(projectId)}
				label="Отчёты с объекта"
				active={pathname.includes(routes.constructionProjectReports(projectId))}
			/>
			<MenuItem
				href={routes.constructionProjectProblems(projectId)}
				label="Отклонения"
				active={pathname.includes(
					routes.constructionProjectProblems(projectId),
				)}
			/>
			<MenuItem
				href={routes.constructionProjectMediaFiles(projectId)}
				label="Фото и видео"
				active={pathname.includes(
					routes.constructionProjectMediaFiles(projectId),
				)}
			/>
			{/* <MenuItem
				href={`/projects/construction/${projectId}/construction/work-requests`}
				label="Открытые работы"
			/>
			<MenuItem
				href={`/projects/construction/${projectId}/construction/work-acts`}
				label="Исполнители работ"
			/> */}
		</div>
	);
};
