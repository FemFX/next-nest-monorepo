import { MenuItem } from '@/components/layout/menu/menu-item';
import { routes } from '@/lib/routes';

export const Menu = ({ projectId }: { projectId: number }) => (
	<div className="hidden w-[210px] flex-none flex-col border-r border-black/10 bg-white py-[8px] sm:flex">
		<MenuItem
			href={routes.constructionProjectAnalytics(projectId)}
			label="Обзор"
		/>
		<MenuItem
			href={routes.constructionProjectAnalyticsWorks(projectId)}
			label="Работы"
		/>
		<MenuItem
			href={routes.constructionProjectAnalyticsResources(projectId)}
			label="Ресурсы"
		/>
	</div>
);
