import { MenuItem } from '@/components/layout/menu/menu-item';
import { routes } from '@/lib/routes';

export const Menu = ({ projectId }: { projectId: number }) => {
	return (
		<div className="hidden w-[210px] flex-none flex-col border-r border-black/10 bg-white py-[8px] sm:flex">
			<MenuItem
				href={routes.constructionProjectSupply(projectId)}
				label="Обзор"
			/>
			{/* <MenuItem
				href={`/projects/construction/${projectId}/supply/requests`}
				label="Потребность"
			/> */}
			<MenuItem
				href={routes.constructionProjectSupplySupplyRequests(projectId)}
				label="Заявки"
			/>
			{/* <MenuItem
				href={`/projects/construction/${projectId}/supply/orders`}
				label="Заказы"
			/> */}
		</div>
	);
};
