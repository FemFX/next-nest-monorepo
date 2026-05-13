'use client';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { ContactType } from '@manage-easy/sdk/types';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';

export const ContactTypeTabs = () => {
	const [tab, setTab] = useQueryState(
		'view',
		parseAsStringEnum([
			...Object.values(ContactType).map((value) => value.toLowerCase()),
			'all',
		]).withDefault('all'),
	);

	return (
		<Tabs
			className="flex-nowrap! overflow-x-auto! whitespace-nowrap! scrollbar-hide"
			activeTab={tab}
			onSelectTab={(e) => setTab(e as ContactType | 'all')}
			items={[
				{ id: 'all', title: 'Все' },
				{ id: ContactType.Client.toLowerCase(), title: 'Клиенты' },
				{ id: ContactType.Agent.toLowerCase(), title: 'Агенты' },
				{
					id: ContactType.Subcontractor.toLowerCase(),
					title: 'Субподрядчики',
				},
				{
					id: ContactType.Supplier.toLowerCase(),
					title: 'Поставщики',
				},
				{
					id: ContactType.Employee.toLowerCase(),
					title: 'Сотрудники',
				},
				{
					id: ContactType.Other.toLowerCase(),
					title: 'Другое',
				},
			]}
		/>
	);
};
