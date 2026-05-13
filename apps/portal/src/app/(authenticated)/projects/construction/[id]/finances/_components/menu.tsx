import { AsideMenu } from '@/components/aside-menu';
import { routes } from '@/lib/routes';

export const Menu = ({ projectId }: { projectId: number }) => {
	return (
		<AsideMenu
			links={[
				{
					href: routes.constructionProjectFinances(projectId),
					label: 'Платежи',
				},
				{
					href: routes.constructionProjectFinancesAnalytics(projectId),
					label: 'Аналитика',
				},
				{
					href: routes.constructionProjectFinancesTransactions(projectId),
					label: 'Фин. операции',
				},
				// {
				// 	href: routes.constructionProjectFinancesMutualSettlements(projectId),
				// 	label: 'Взаиморасчеты',
				// },
			]}
		/>
	);
};
