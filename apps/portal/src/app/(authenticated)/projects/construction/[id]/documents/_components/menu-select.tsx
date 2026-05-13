'use client';

import { routes } from '@/lib/routes';
import { Select } from '@gravity-ui/uikit';
import { useGetProjectAgreements } from '@manage-easy/sdk/hooks/projectAgreements';
import { usePathname, useRouter } from 'next/navigation';

export const MenuSelect = ({ projectId }: { projectId: number }) => {
	const router = useRouter();
	const pathname = usePathname();

	const { data: agreements, isLoading } = useGetProjectAgreements(projectId, {
		query: {
			select: (data) => data.map((e) => ({ id: e.id, title: e.number })),
		},
	});

	const menuItems = [
		{
			label: 'Договор',
			href: routes.constructionProjectContract(projectId),
		},
		...(agreements ?? []).map((a, i) => ({
			label: `${i + 1}. ДС №${a.title}`,
			href: routes.constructionProjectAgreement(projectId, a.id),
		})),
	];

	const activeItem = menuItems.find((item) => pathname === item.href);
	// TODO:Create button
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
