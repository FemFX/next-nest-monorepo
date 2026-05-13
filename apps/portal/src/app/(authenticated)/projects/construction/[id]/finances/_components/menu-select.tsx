'use client';

import { routes } from '@/lib/routes';
import { Select } from '@gravity-ui/uikit';
import { usePathname, useRouter } from 'next/navigation';

export const MenuSelect = ({ projectId }: { projectId: number }) => {
	const router = useRouter();
	const pathname = usePathname();

	const menuItems = [
		{
			href: routes.constructionProjectFinances(projectId),
			label: 'Платежи',
		},
		{
			href: routes.constructionProjectFinancesTransactions(projectId),
			label: 'Фин. операции',
		},
		// {
		// 	href: routes.constructionProjectFinancesMutualSettlements(projectId),
		// 	label: 'Взаиморасчеты',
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
